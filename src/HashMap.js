import {LinkedList} from "./LinkedList.js";

export class HashMap {
    constructor(capacity = 16, loadFactor = 0.75) {
        this.capacity = capacity;
        this.loadFactor = loadFactor;
        this.buckets = new Array(this.capacity).fill(null);
    }

    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }

        return hashCode;
    }

    resize() {
        const oldBuckets = this.buckets;
        this.capacity *= 2; // Doubles the capacity size
        this.buckets = new Array(this.capacity).fill(null);
        console.log(this.buckets);
        oldBuckets.forEach(bucket => {
            if (bucket !== null) {
                let currNode = bucket.listHead;

                while (currNode !== null) {
                    this.set(currNode.key, currNode.value); // Re-hash old keys
                    currNode = currNode.nextNode;
                }
            }
        })
    }

    get(key) {
        const hashCode = this.hash(key);

        if (this.buckets[hashCode] === null || !this.buckets[hashCode].contains(key)) {
            return null;
        }
        else {
            return this.buckets[hashCode].get(key);
        }
    }

    getPosition(key) {
        const entries = this.entries();

        for (const [bucket, nodes] of Object.entries(entries)) {
            if (nodes.length === 0) continue;

            for (let nodeIndex = 0; nodeIndex < nodes.length; nodeIndex++) {
                if (nodes[nodeIndex].key === key) {
                    return {
                        bucket: Number(bucket),
                        node: nodeIndex
                    };
                }
            }
        }

        return null;
    }

    set(key, value) {
        const hashCode = this.hash(key);

        if (this.length() >= (this.capacity * this.loadFactor)) {
            console.warn("Capacity has reached the load factor!!!");
            this.resize();
        }

        // Creating a new Linked List for empty bucket
        if (this.buckets[hashCode] === null) {
            this.buckets[hashCode] = new LinkedList();
            this.buckets[hashCode].append(key, value);
            return;
        }

        // Checking if an already occupied bucket contains a similar key
        // If it does, modify the value,
        // If it doesn't, append a new NODE to the list
        if (this.buckets[hashCode].contains(key)) {
            const index = this.buckets[hashCode].find(key);
            this.buckets[hashCode].removeAt(index);
            this.buckets[hashCode].insertAt(index, key, value);
        }
        else {
            this.buckets[hashCode].append(key, value);
        }
    }

    has(key) {
        const hashCode = this.hash(key);

        return !(this.buckets[hashCode] === null || !this.buckets[hashCode].contains(key));
    }

    remove(key) {
        const hashCode = this.hash(key);

        // Exit if key doesn't exist
        if (!this.has(key)) return;

        // If the key is the only element in the bucket, we remove the entire LinkedList
        // Else we remove the specific index of the key
        if (this.buckets[hashCode].size() === 1) {
            this.buckets[hashCode] = null;
        }
        else {
            this.buckets[hashCode].removeAt(this.buckets[hashCode].find(key));
        }
    }

    // Returns the total number of keys in the HashMap
    length() {
        let total = 0;
        this.buckets.forEach(bucket => {
            if (bucket !== null) {
                total += bucket.size();
            }
        });
        return total;
    }

    clear() {
        this.buckets = new Array(this.capacity).fill(null);
    }

    keys() {
        let keys = [];

        this.buckets.forEach(bucket => {
            if (bucket !== null) {
                keys = keys.concat(bucket.getKeys());
            }
        });

        return keys;
    }

    values() {
        let values = [];

        this.buckets.forEach(bucket => {
            if (bucket !== null) {
                values = values.concat(bucket.getValues());
            }
        })

        return values;
    }

    entries() {
        let entries = {};

        for (let i = 0; i < this.capacity; i++) {
            entries[i] = [];
            if (this.buckets[i] === null) continue;

            const keys = this.buckets[i].getKeys();
            const values = this.buckets[i].getValues();

            entries[i] = keys.map((key, index) => ({
                key,
                value: values[index]
            }));
        }

        return entries;
    }

    forEach(callback) {
        for (let i = 0; i < this.buckets.length; i++) {
            callback(this.buckets[i], i);
        }
    }

    clone() {
        let clonedMap = new HashMap(this.capacity, this.loadFactor);
        clonedMap.buckets = this.buckets.map((bucket) => (
            bucket ? bucket.clone() : null
        ));
        return clonedMap;
    }
}