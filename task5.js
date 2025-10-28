const counter = {
    count: 0,
  
    increment() {
      this.count++;
      console.log("Incremented:", this.count);
    },
  
    decrement() {
      this.count--;
      console.log("Decremented:", this.count);
    },
  
    show() {
      console.log("Current count:", this.count);
    },
  };
  
  counter.increment();
  counter.increment();
  counter.show(); 
  
  const inc = counter.increment;
  inc(); 
  
  const fixedInc = counter.increment.bind(counter);
  fixedInc();
  fixedInc();
  counter.show(); 
  