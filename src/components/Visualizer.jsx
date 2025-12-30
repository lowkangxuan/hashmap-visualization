import {useRef} from "react";
import "../styles/Visualizer.css"
import {LineRenderer} from "./LineRenderer.jsx";
import {NodeComponent} from "./NodeComponent.jsx";

export function Visualizer({hashMap, selectedNode}) {
    const size = hashMap.capacity;
    let buckets = [];
    const entries = hashMap.entries();

    // nodeRefs.current[bucketKey][nodeKey] = DOMElement
    const nodeRef = useRef({});

    const containerRef = useRef(null);

    for (let bucketIndex = 0; bucketIndex < size; bucketIndex++) {
        const nodes = entries[bucketIndex].map((entry, nodeIndex) => {
            const isNodeSelected = (
                selectedNode !== null &&
                selectedNode.bucket === bucketIndex &&
                selectedNode.node === nodeIndex
            )

            return (
                <NodeComponent key={`node-${nodeIndex}`}
                               bucketIndex={bucketIndex}
                               nodeIndex={nodeIndex}
                               nodeKey={entry.key}
                               nodeValue={entry.value}
                               nodeRef={nodeRef}
                               selected={isNodeSelected}
               />
            )
        });

        buckets.push(
            <div key={bucketIndex} className="bucket">
                <div className="index">
                    {bucketIndex}
                </div>
                <div className="nodes">
                    {nodes}
                </div>
            </div>
        )
    }

    return (
        <div ref={containerRef} style={{ position: "relative" }}>
            <div className="hashmap-container">
                {buckets}
            </div>
            <LineRenderer containerRef={containerRef} nodeRef={nodeRef} entries={entries} />
        </div>
    );
}