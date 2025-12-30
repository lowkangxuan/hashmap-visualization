import {Node} from './Node';

export class LinkedList {
    constructor() {
        this.listHead = null;
    }

    head() {
        return this.listHead;
    }

    tail() {
        let currNode = this.listHead;

        while (currNode !== null) {
            if (currNode.nextNode === null) {
                return currNode;
            }
            currNode = currNode.nextNode;
        }
    }

    size() {
        let size = 0;
        let currNode = this.listHead;

        while (currNode !== null) {
            size++;
            currNode = currNode.nextNode;
        }

        return size;
    }

    append(key, value) {
        const newNode = new Node(key, value);

        if (this.listHead === null) {
            this.listHead = newNode;
            return;
        }

        let currNode = this.listHead;
        while (currNode.nextNode !== null) {
            currNode = currNode.nextNode;
        }
        currNode.nextNode = newNode;
    }

    prepend(key, value) {
        if (this.listHead !== null) {
            const tempNode = this.listHead;
            this.listHead = new Node(key, value, tempNode);
        }
    }

    pop() {
        let prevNode = null;
        let currNode = this.listHead;

        while (currNode.nextNode !== null) {
            prevNode = currNode;
            currNode = currNode.nextNode;
        }

        prevNode.nextNode = null;
    }

    insertAt(index, key, value) {
        const newNode = new Node(key, value);
        let currIndex = 0;
        let prevNode = null;
        let currNode = this.listHead;

        // Specifically target index === 0 to modify the HEAD node
        if (index === 0) {
            const tempNode = this.listHead;
            this.listHead = newNode;
            newNode.nextNode = tempNode;
            return; // Exit the function
        }

        if (index === this.size()) {
            this.append(key, value);
            return;
        }

        if (index > this.size()) {
            console.error(("Index exceeds size of list"));
            return;
        }

        while (currNode !== null) {
            if (currIndex === index) {
                prevNode.nextNode = newNode;
                newNode.nextNode = currNode;
                return;
            }

            currIndex++;
            prevNode = currNode;
            currNode = currNode.nextNode;
        }
    }

    removeAt(index) {
        let currIndex = 0;
        let prevNode = null;
        let currNode = this.listHead;

        if (index >= this.size()) {
            console.error(("Index exceeds size of list"));
            return;
        }

        if (index === 0) {
            this.listHead = this.listHead.nextNode;
            return;
        }

        while (currNode !== null) {
            if (currIndex === index) {
                if (prevNode !== null) {
                    prevNode.nextNode = currNode.nextNode;
                }
                return;
            }

            currIndex++;
            prevNode = currNode;
            currNode = currNode.nextNode;
        }
    }

    get(key) {
        const index = this.find(key);
        return this.at(index);
    }

    at(index) {
        let currIndex = 0;
        let currNode = this.listHead;

        while (currNode !== null) {
            if (currIndex === index) {
                return currNode;
            }

            if (currNode.nextNode === null) {
                console.error("Index Out Of Bounds: Cannot access element at index " + index);
            }

            currIndex++;
            currNode = currNode.nextNode;
        }
    }

    contains(key) {
        let currNode = this.listHead;

        while (currNode !== null) {
            if (currNode.key === key) {
                return true;
            }

            currNode = currNode.nextNode;
        }

        return false;
    }

    // Returns the index of the key in the list and otherwise returns -1 if it does not exist
    find(key) {
        let currIndex = 0;
        let currNode = this.listHead;

        while (currNode !== null) {
            if (currNode.key === key) {
                return currIndex;
            }

            currIndex++;
            currNode = currNode.nextNode;
        }

        return -1;
    }


    // Returns an array of all the keys
    getKeys() {
        let keys = [];
        let currNode = this.listHead;

        while (currNode !== null) {
            keys.push(currNode.key);
            currNode = currNode.nextNode;
        }
        return keys;
    }

    // Returns an array of all the values
    getValues() {
        let values = [];
        let currNode = this.listHead;

        while (currNode !== null) {
            values.push(currNode.value);
            currNode = currNode.nextNode;
        }
        return values;
    }

    toString() {
        let currNode = this.listHead;
        let result = "";

        while (currNode !== null) {
            result += `( ${currNode.key} ) -> `;
            currNode = currNode.nextNode;
        }

        result += "null";
        return result;
    }

    clone() {
        let clonedList = new LinkedList();
        let currNode = this.listHead;

        if (currNode === null) return clonedList;

        while (currNode !== null) {
            clonedList.append(currNode.key, currNode.value);
            currNode = currNode.nextNode;
        }

        return clonedList;
    }
}