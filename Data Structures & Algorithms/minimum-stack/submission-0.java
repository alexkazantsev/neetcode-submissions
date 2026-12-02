class MinStack {
    private List<Integer> stack = new ArrayList<>();

    public MinStack() {
        
    }
    
    public void push(int val) {
        this.stack.add(val);
    }
    
    public void pop() {
        if (!this.stack.isEmpty()) {
            this.stack.remove(this.stack.size() - 1);
        }
    }
    
    public int top() {
        return this.stack.get(this.stack.size() - 1);
    }
    
    public int getMin() {
        return Collections.min(this.stack);
    }
}
