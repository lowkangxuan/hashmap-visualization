import './App.css'
import {HashMap} from "./HashMap.js";
import {useRef, useState} from "react";
import {Visualizer} from "./components/Visualizer.jsx";
import {Editor} from "./components/Editor.jsx";

function App() {
    const [hashMap, setHashMap] = useState(new HashMap());
    const [selectedNode, setSelectedNode] = useState(null);
    const timeoutRef = useRef(null);

    function handleSelection(nodePosition) {
        setSelectedNode(nodePosition);

        if (timeoutRef.current) clearTimeout(timeoutRef.current);

        timeoutRef.current = setTimeout(() => {
            setSelectedNode(null);
        }, 10000);
    }

    return (
        <>
            <div style={{
                width: "640px",
                height: "640px",
                overflow: "auto",
            }}>
                <Visualizer hashMap={hashMap}
                            selectedNode={selectedNode}
                />
            </div>
            <Editor hashMap={hashMap}
                    setHashMap={setHashMap}
                    setSelectedNode={handleSelection}
            />
        </>
    )
}
export default App
