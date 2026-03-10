import React, { useState, useEffect } from 'react';
import './AdvancedCharts.css';

const AdvancedCharts = ({ data, type = 'line', title, subtitle }) => {
    const [animationComplete, setAnimationComplete] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setAnimationComplete(true), 500);
        return () => clearTimeout(timer);
    }, []);

    // Line Chart Component
    const LineChart = ({ data, width = 400, height = 200 }) => {
        if (!data || data.length === 0) return null;

        const maxValue = Math.max(...data.map(d => d.value));
        const minValue = Math.min(...data.map(d => d.value));
        const range = maxValue - minValue || 1;

        const points = data.map((item, index) => {
            const x = (index / (data.length - 1)) * (width - 40) + 20;
            const y = height - 20 - ((item.value - minValue) / range) * (height - 40);
            return { x, y, value: item.value, label: item.label };
        });

        const pathData = points.map((point, index) => 
            `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
        ).join(' ');

        return (
            <div className="line-chart-container">
                <svg width={width} height={height} className="line-chart">
                    {/* Grid lines */}
                    <defs>
                        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="var(--primary-color)" stopOpacity="0.8"/>
                            <stop offset="100%" stopColor="var(--primary-color)" stopOpacity="0.1"/>
                        </linearGradient>
                        <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="var(--primary-color)" stopOpacity="0.2"/>
                            <stop offset="100%" stopColor="var(--primary-color)" stopOpacity="0.05"/>
                        </linearGradient>
                    </defs>
                    
                    {/* Grid */}
                    {[0, 1, 2, 3, 4].map(i => (
                        <line
                            key={i}
                            x1="20"
                            y1={20 + (i * (height - 40) / 4)}
                            x2={width - 20}
                            y2={20 + (i * (height - 40) / 4)}
                            stroke="var(--gray-200)"
                            strokeWidth="1"
                            strokeDasharray="2,2"
                        />
                    ))}
                    
                    {/* Area under curve */}
                    <path
                        d={`${pathData} L ${points[points.length - 1].x} ${height - 20} L 20 ${height - 20} Z`}
                        fill="url(#areaGradient)"
                        className={animationComplete ? 'animate-area' : ''}
                    />
                    
                    {/* Main line */}
                    <path
                        d={pathData}
                        fill="none"
                        stroke="url(#lineGradient)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={animationComplete ? 'animate-line' : ''}
                    />
                    
                    {/* Data points */}
                    {points.map((point, index) => (
                        <g key={index}>
                            <circle
                                cx={point.x}
                                cy={point.y}
                                r="4"
                                fill="var(--white)"
                                stroke="var(--primary-color)"
                                strokeWidth="2"
                                className={`data-point ${animationComplete ? 'animate-point' : ''}`}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            />
                            <circle
                                cx={point.x}
                                cy={point.y}
                                r="8"
                                fill="transparent"
                                className="hover-area"
                                data-value={point.value}
                                data-label={point.label}
                            />
                        </g>
                    ))}
                </svg>
                
                {/* X-axis labels */}
                <div className="chart-labels">
                    {data.map((item, index) => (
                        <span key={index} className="chart-label">
                            {item.label}
                        </span>
                    ))}
                </div>
            </div>
        );
    };

    // Bar Chart Component
    const BarChart = ({ data, width = 400, height = 200 }) => {
        if (!data || data.length === 0) return null;

        const maxValue = Math.max(...data.map(d => d.value));
        const barWidth = (width - 40) / data.length - 10;

        return (
            <div className="bar-chart-container">
                <svg width={width} height={height} className="bar-chart">
                    <defs>
                        <linearGradient id="barGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="var(--primary-color)"/>
                            <stop offset="100%" stopColor="var(--primary-light)"/>
                        </linearGradient>
                    </defs>
                    
                    {data.map((item, index) => {
                        const barHeight = (item.value / maxValue) * (height - 40);
                        const x = 20 + index * (barWidth + 10);
                        const y = height - 20 - barHeight;
                        
                        return (
                            <g key={index}>
                                <rect
                                    x={x}
                                    y={y}
                                    width={barWidth}
                                    height={barHeight}
                                    fill="url(#barGradient)"
                                    rx="4"
                                    className={`bar ${animationComplete ? 'animate-bar' : ''}`}
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                />
                                <text
                                    x={x + barWidth / 2}
                                    y={y - 5}
                                    textAnchor="middle"
                                    className="bar-value"
                                    fill="var(--gray-700)"
                                    fontSize="12"
                                >
                                    {item.value}
                                </text>
                            </g>
                        );
                    })}
                </svg>
                
                <div className="chart-labels">
                    {data.map((item, index) => (
                        <span key={index} className="chart-label">
                            {item.label}
                        </span>
                    ))}
                </div>
            </div>
        );
    };

    // Donut Chart Component
    const DonutChart = ({ data, width = 200, height = 200 }) => {
        if (!data || data.length === 0) return null;

        const total = data.reduce((sum, item) => sum + item.value, 0);
        const centerX = width / 2;
        const centerY = height / 2;
        const radius = Math.min(width, height) / 2 - 20;
        const innerRadius = radius * 0.6;

        let currentAngle = -90;
        const colors = [
            'var(--primary-color)',
            'var(--secondary-color)',
            'var(--success-color)',
            'var(--warning-color)',
            'var(--error-color)'
        ];

        return (
            <div className="donut-chart-container">
                <svg width={width} height={height} className="donut-chart">
                    {data.map((item, index) => {
                        const percentage = (item.value / total) * 100;
                        const angle = (item.value / total) * 360;
                        const startAngle = currentAngle;
                        const endAngle = currentAngle + angle;
                        
                        const x1 = centerX + radius * Math.cos((startAngle * Math.PI) / 180);
                        const y1 = centerY + radius * Math.sin((startAngle * Math.PI) / 180);
                        const x2 = centerX + radius * Math.cos((endAngle * Math.PI) / 180);
                        const y2 = centerY + radius * Math.sin((endAngle * Math.PI) / 180);
                        
                        const x3 = centerX + innerRadius * Math.cos((endAngle * Math.PI) / 180);
                        const y3 = centerY + innerRadius * Math.sin((endAngle * Math.PI) / 180);
                        const x4 = centerX + innerRadius * Math.cos((startAngle * Math.PI) / 180);
                        const y4 = centerY + innerRadius * Math.sin((startAngle * Math.PI) / 180);
                        
                        const largeArcFlag = angle > 180 ? 1 : 0;
                        
                        const pathData = [
                            `M ${x1} ${y1}`,
                            `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
                            `L ${x3} ${y3}`,
                            `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${x4} ${y4}`,
                            'Z'
                        ].join(' ');
                        
                        currentAngle += angle;
                        
                        return (
                            <path
                                key={index}
                                d={pathData}
                                fill={colors[index % colors.length]}
                                className={`donut-segment ${animationComplete ? 'animate-segment' : ''}`}
                                style={{ animationDelay: `${index * 0.2}s` }}
                                data-label={item.label}
                                data-value={item.value}
                                data-percentage={percentage.toFixed(1)}
                            />
                        );
                    })}
                    
                    {/* Center text */}
                    <text
                        x={centerX}
                        y={centerY - 5}
                        textAnchor="middle"
                        className="donut-total"
                        fill="var(--gray-900)"
                        fontSize="24"
                        fontWeight="700"
                    >
                        {total}
                    </text>
                    <text
                        x={centerX}
                        y={centerY + 15}
                        textAnchor="middle"
                        className="donut-label"
                        fill="var(--gray-600)"
                        fontSize="12"
                    >
                        Total
                    </text>
                </svg>
                
                <div className="donut-legend">
                    {data.map((item, index) => (
                        <div key={index} className="legend-item">
                            <div 
                                className="legend-color"
                                style={{ backgroundColor: colors[index % colors.length] }}
                            ></div>
                            <span className="legend-label">{item.label}</span>
                            <span className="legend-value">{item.value}</span>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="advanced-chart">
            {title && (
                <div className="chart-header">
                    <h3 className="chart-title">{title}</h3>
                    {subtitle && <p className="chart-subtitle">{subtitle}</p>}
                </div>
            )}
            
            <div className="chart-content">
                {type === 'line' && <LineChart data={data} />}
                {type === 'bar' && <BarChart data={data} />}
                {type === 'donut' && <DonutChart data={data} />}
            </div>
        </div>
    );
};

export default AdvancedCharts;