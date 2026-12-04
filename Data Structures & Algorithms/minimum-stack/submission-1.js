class MinStack {
    stack = []
    min = []
    
    constructor() {}

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.stack.push(val)
        this.min.push(Math.min(val, this.min.length ? this.min.at(-1) : val))
    }

    /**
     * @return {void}
     */
    pop() {
        this.stack.pop()
        this.min.pop()
    }

    /**
     * @return {number}
     */
    top() {
        return this.stack.at(-1)
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.min.at(-1)
    }
}
