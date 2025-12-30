import {useLayoutEffect, useState} from "react";

export function LineRenderer({containerRef, nodeRef, entries}) {
    const [lines, setLines] = useState([]);

    // TODO: Handle resizing to re-render lines

    useLayoutEffect(() => {
        if (!containerRef.current) return;
        if (!nodeRef.current) return;

        const newLines = [];
        const c = containerRef.current.getBoundingClientRect();

        for (const [bucket, nodesObj] of Object.entries(nodeRef.current)) {
            const nodes = Object.entries(nodesObj);
            if (nodes.length <= 1) continue;

            const n1 = nodes[0][1].getBoundingClientRect();
            const n2 = nodes[nodes.length - 1][1].getBoundingClientRect();

            const x1 = n1.left + n1.width / 2 - c.left;
            const y1 = n1.top + n1.height / 2 - c.top;
            const x2 = n2.left + n2.width / 2 - c.left;
            const y2 = n2.top + n2.height / 2 - c.top;

            newLines.push({x1, y1, x2, y2});
        }

        setLines(newLines);
    }, [entries]);

    return (
        <svg style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            zIndex: -1,
        }}>
            {lines.map((line, i) => (
                <line
                    key={i}
                    x1={line.x1}
                    y1={line.y1}
                    x2={line.x2}
                    y2={line.y2}
                    stroke="black"
                    strokeWidth="2"
                />
            ))}
        </svg>
    );
}