export class Node {
    constructor(key = null, value = null, nextNode = null) {
        this.key = key;
        this.value = value;
        this.nextNode = nextNode;
    }

    clone() {
        return new Node(
            this.key,
            this.value,
            this.nextNode ? this.nextNode.clone() : null
        );
    }
}