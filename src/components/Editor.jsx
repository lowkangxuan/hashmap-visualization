import {useState} from "react";
import {InputField} from "./InputField.jsx";
import {Button} from "./Button.jsx";

export function Editor({hashMap, setHashMap, setSelectedNode}) {
    const [input, setInput] = useState({
        key: "",
        value: "",
    });

    function handleInputChange(e) {
        const {id, value} = e.target;

        setInput((prev) => ({
            ...prev,
            [id]: value,
        }));
    }

    function handleButtonClick(e) {
        const action = e.target.id;
        const {key, value} = input;

        if (key === "" || value === "") return; // Cannot enter empty key or value TODO: Handle error later

        if (action === "get") {
            const position = hashMap.getPosition(key);
            setSelectedNode(position);
            return;
        }

        if (action === "set") {
            setHashMap((prev) => {
               const clone = prev.clone();
               clone.set(key, value);
               return clone;
            });
            return;
        }

        if (action === "remove") {
            setHashMap((prev) => {
               const clone = prev.clone();
               clone.remove(key);
               return clone;
            });
            return;
        }
    }

    return (
        <div>
            <InputField id="key"
                        label="Key"
                        value={input.key}
                        onChange={handleInputChange}
            />
            <InputField id="value"
                        label="Value"
                        value={input.value}
                        onChange={handleInputChange}
            />
            <Button id="remove" onClick={handleButtonClick}>Remove</Button>
            <Button id="get" onClick={handleButtonClick}>Get</Button>
            <Button id="set" onClick={handleButtonClick}>Set</Button>
        </div>
    )
}