'use client';

interface AttributeRadarChartProps {
    attributes: {
        speed: number;
        shooting: number;
        passing: number;
        dribbling: number;
        defense: number;
        physical: number;
    };
}

export default function AttributeRadarChart({ attributes }: AttributeRadarChartProps) {
    const size = 200;
    const center = size / 2;
    const radius = size / 2 - 40; // Padding
    const levels = 5;

    // Attributes order: Top, Top-Right, Bottom-Right, Bottom-Left, Top-Left
    const keys = ['speed', 'shooting', 'passing', 'dribbling', 'defense', 'physical'] as const;
    const labels = ['Speed', 'Shooting', 'Passing', 'Dribbling', 'Defense', 'Physical'];

    const angleSlice = (Math.PI * 2) / 6;

    // Helper to calculate coordinates
    const getCoordinates = (value: number, index: number, max: number = 100) => {
        const angle = index * angleSlice - Math.PI / 2; // Start from top
        const r = (value / max) * radius;
        const x = center + r * Math.cos(angle);
        const y = center + r * Math.sin(angle);
        return { x, y };
    };

    // Generate grid points
    const gridPoints = Array.from({ length: levels }).map((_, levelIndex) => {
        const levelValue = ((levelIndex + 1) / levels) * 100;
        return keys.map((_, i) => getCoordinates(levelValue, i)).map(p => `${p.x},${p.y}`).join(' ');
    });

    // Generate data polygon
    const dataPoints = keys.map((key, i) => {
        const value = attributes[key];
        const { x, y } = getCoordinates(value, i);
        return `${x},${y}`;
    }).join(' ');

    return (
        <div className="flex flex-col items-center bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm">
            <h3 className="text-sm font-bold text-gray-400 mb-4 uppercase tracking-wider">Player Attributes</h3>
            <div className="relative">
                <svg width={size} height={size} className="overflow-visible">
                    {/* Grid Polygons */}
                    {gridPoints.map((points, i) => (
                        <polygon
                            key={i}
                            points={points}
                            fill="none"
                            stroke="rgba(255,255,255,0.1)"
                            strokeWidth="1"
                        />
                    ))}

                    {/* Axis Lines */}
                    {keys.map((_, i) => {
                        const { x, y } = getCoordinates(100, i);
                        return (
                            <line
                                key={i}
                                x1={center}
                                y1={center}
                                x2={x}
                                y2={y}
                                stroke="rgba(255,255,255,0.1)"
                                strokeWidth="1"
                            />
                        );
                    })}

                    {/* Data Polygon */}
                    <polygon
                        points={dataPoints}
                        fill="rgba(250, 204, 21, 0.2)" // Yellow-400 with opacity
                        stroke="#FACC15" // Yellow-400
                        strokeWidth="2"
                        className="drop-shadow-[0_0_10px_rgba(250,204,21,0.3)]"
                    />

                    {/* Labels */}
                    {keys.map((_, i) => {
                        const { x, y } = getCoordinates(115, i); // Push labels out a bit
                        return (
                            <text
                                key={i}
                                x={x}
                                y={y}
                                textAnchor="middle"
                                dominantBaseline="middle"
                                className="text-[10px] fill-gray-400 font-bold uppercase"
                            >
                                {labels[i]}
                            </text>
                        );
                    })}
                </svg>
            </div>
        </div>
    );
}
