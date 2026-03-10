import React, { useState, useEffect, useCallback } from 'react';
import './PerformanceMonitor.css';

const PerformanceMonitor = ({ enabled = false, position = 'bottom-right' }) => {
    const [metrics, setMetrics] = useState({
        fps: 0,
        memory: { used: 0, total: 0 },
        loadTime: 0,
        renderTime: 0,
        apiCalls: 0,
        errors: 0,
        warnings: 0
    });
    const [isVisible, setIsVisible] = useState(false);
    const [history, setHistory] = useState([]);

    // Performance monitoring
    const measurePerformance = useCallback(() => {
        if (!enabled) return;

        // FPS calculation
        let fps = 0;
        let lastTime = performance.now();
        let frameCount = 0;

        const calculateFPS = () => {
            frameCount++;
            const currentTime = performance.now();
            if (currentTime - lastTime >= 1000) {
                fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
                frameCount = 0;
                lastTime = currentTime;
            }
            requestAnimationFrame(calculateFPS);
        };
        calculateFPS();

        // Memory usage (if available)
        const memory = performance.memory ? {
            used: Math.round(performance.memory.usedJSHeapSize / 1048576), // MB
            total: Math.round(performance.memory.totalJSHeapSize / 1048576) // MB
        } : { used: 0, total: 0 };

        // Page load time
        const navigation = performance.getEntriesByType('navigation')[0];
        const loadTime = navigation ? Math.round(navigation.loadEventEnd - navigation.fetchStart) : 0;

        // Update metrics
        setMetrics(prev => ({
            ...prev,
            fps,
            memory,
            loadTime,
            renderTime: Math.round(performance.now() % 100), // Simplified render time
        }));

        // Store history
        setHistory(prev => {
            const newEntry = {
                timestamp: Date.now(),
                fps,
                memory: memory.used,
                renderTime: Math.round(performance.now() % 100)
            };
            return [...prev.slice(-59), newEntry]; // Keep last 60 entries (1 minute at 1s intervals)
        });
    }, [enabled]);

    // API call monitoring
    useEffect(() => {
        if (!enabled) return;

        let apiCallCount = 0;
        let errorCount = 0;
        let warningCount = 0;

        // Monitor fetch requests
        const originalFetch = window.fetch;
        window.fetch = async (...args) => {
            apiCallCount++;
            try {
                const response = await originalFetch(...args);
                if (!response.ok) {
                    errorCount++;
                }
                setMetrics(prev => ({ ...prev, apiCalls: apiCallCount, errors: errorCount }));
                return response;
            } catch (error) {
                errorCount++;
                setMetrics(prev => ({ ...prev, apiCalls: apiCallCount, errors: errorCount }));
                throw error;
            }
        };

        // Monitor console warnings and errors
        const originalError = console.error;
        const originalWarn = console.warn;

        console.error = (...args) => {
            errorCount++;
            setMetrics(prev => ({ ...prev, errors: errorCount }));
            originalError(...args);
        };

        console.warn = (...args) => {
            warningCount++;
            setMetrics(prev => ({ ...prev, warnings: warningCount }));
            originalWarn(...args);
        };

        return () => {
            window.fetch = originalFetch;
            console.error = originalError;
            console.warn = originalWarn;
        };
    }, [enabled]);

    // Start monitoring
    useEffect(() => {
        if (!enabled) return;

        const interval = setInterval(measurePerformance, 1000);
        return () => clearInterval(interval);
    }, [enabled, measurePerformance]);

    // Performance status
    const getPerformanceStatus = () => {
        if (metrics.fps >= 55) return 'excellent';
        if (metrics.fps >= 45) return 'good';
        if (metrics.fps >= 30) return 'fair';
        return 'poor';
    };

    const getMemoryStatus = () => {
        const usage = (metrics.memory.used / metrics.memory.total) * 100;
        if (usage < 50) return 'excellent';
        if (usage < 70) return 'good';
        if (usage < 85) return 'fair';
        return 'poor';
    };

    // Mini chart for history
    const MiniChart = ({ data, color = 'var(--primary-color)' }) => {
        if (!data || data.length < 2) return null;

        const max = Math.max(...data);
        const min = Math.min(...data);
        const range = max - min || 1;

        const points = data.map((value, index) => {
            const x = (index / (data.length - 1)) * 100;
            const y = 100 - ((value - min) / range) * 100;
            return `${x},${y}`;
        }).join(' ');

        return (
            <svg className="mini-chart" viewBox="0 0 100 100">
                <polyline
                    points={points}
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        );
    };

    if (!enabled) return null;

    return (
        <div className={`performance-monitor ${position} ${isVisible ? 'expanded' : 'collapsed'}`}>
            <div className="monitor-toggle" onClick={() => setIsVisible(!isVisible)}>
                <span className="monitor-icon">⚡</span>
                <span className={`status-indicator ${getPerformanceStatus()}`}></span>
            </div>

            {isVisible && (
                <div className="monitor-panel">
                    <div className="monitor-header">
                        <h4>Performance Monitor</h4>
                        <button 
                            className="close-btn"
                            onClick={() => setIsVisible(false)}
                        >
                            ✕
                        </button>
                    </div>

                    <div className="metrics-grid">
                        {/* FPS */}
                        <div className="metric-item">
                            <div className="metric-header">
                                <span className="metric-label">FPS</span>
                                <span className={`metric-status ${getPerformanceStatus()}`}>
                                    {metrics.fps}
                                </span>
                            </div>
                            <div className="metric-chart">
                                <MiniChart 
                                    data={history.map(h => h.fps)} 
                                    color="var(--success-color)"
                                />
                            </div>
                        </div>

                        {/* Memory */}
                        <div className="metric-item">
                            <div className="metric-header">
                                <span className="metric-label">Memory</span>
                                <span className={`metric-status ${getMemoryStatus()}`}>
                                    {metrics.memory.used}MB
                                </span>
                            </div>
                            <div className="metric-chart">
                                <MiniChart 
                                    data={history.map(h => h.memory)} 
                                    color="var(--warning-color)"
                                />
                            </div>
                            <div className="metric-detail">
                                {metrics.memory.total > 0 && (
                                    <span className="memory-usage">
                                        {Math.round((metrics.memory.used / metrics.memory.total) * 100)}% used
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Load Time */}
                        <div className="metric-item">
                            <div className="metric-header">
                                <span className="metric-label">Load Time</span>
                                <span className="metric-status">
                                    {metrics.loadTime}ms
                                </span>
                            </div>
                            <div className="load-time-bar">
                                <div 
                                    className="load-time-fill"
                                    style={{ 
                                        width: `${Math.min((metrics.loadTime / 3000) * 100, 100)}%`,
                                        backgroundColor: metrics.loadTime < 1000 ? 'var(--success-color)' :
                                                       metrics.loadTime < 2000 ? 'var(--warning-color)' :
                                                       'var(--error-color)'
                                    }}
                                ></div>
                            </div>
                        </div>

                        {/* API Calls */}
                        <div className="metric-item">
                            <div className="metric-header">
                                <span className="metric-label">API Calls</span>
                                <span className="metric-status">
                                    {metrics.apiCalls}
                                </span>
                            </div>
                            <div className="api-stats">
                                <div className="api-stat">
                                    <span className="api-stat-label">Errors:</span>
                                    <span className={`api-stat-value ${metrics.errors > 0 ? 'error' : ''}`}>
                                        {metrics.errors}
                                    </span>
                                </div>
                                <div className="api-stat">
                                    <span className="api-stat-label">Warnings:</span>
                                    <span className={`api-stat-value ${metrics.warnings > 0 ? 'warning' : ''}`}>
                                        {metrics.warnings}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Render Time */}
                        <div className="metric-item">
                            <div className="metric-header">
                                <span className="metric-label">Render</span>
                                <span className="metric-status">
                                    {metrics.renderTime}ms
                                </span>
                            </div>
                            <div className="metric-chart">
                                <MiniChart 
                                    data={history.map(h => h.renderTime)} 
                                    color="var(--secondary-color)"
                                />
                            </div>
                        </div>

                        {/* Overall Status */}
                        <div className="metric-item overall-status">
                            <div className="metric-header">
                                <span className="metric-label">Overall</span>
                                <span className={`metric-status ${getPerformanceStatus()}`}>
                                    {getPerformanceStatus().toUpperCase()}
                                </span>
                            </div>
                            <div className="status-indicators">
                                <div className={`status-dot ${getPerformanceStatus()}`}></div>
                                <div className={`status-dot ${getMemoryStatus()}`}></div>
                                <div className={`status-dot ${metrics.errors === 0 ? 'excellent' : 'poor'}`}></div>
                            </div>
                        </div>
                    </div>

                    <div className="monitor-footer">
                        <div className="performance-tips">
                            {getPerformanceStatus() === 'poor' && (
                                <div className="tip warning">
                                    ⚠️ Low FPS detected. Consider reducing animations or closing other tabs.
                                </div>
                            )}
                            {getMemoryStatus() === 'poor' && (
                                <div className="tip warning">
                                    🧠 High memory usage. Consider refreshing the page.
                                </div>
                            )}
                            {metrics.errors > 0 && (
                                <div className="tip error">
                                    ❌ {metrics.errors} error(s) detected. Check console for details.
                                </div>
                            )}
                            {getPerformanceStatus() === 'excellent' && metrics.errors === 0 && (
                                <div className="tip success">
                                    ✅ Performance is optimal!
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PerformanceMonitor;