interface Observer { 
    update(msg: string): void; 
}

class PromotionSystem implements Observer {
    update(msg: string): void {
        console.log("Promotional message:", msg);
    }
}

class DrinkOrder {
    private observers: Observer[] = [];

    addObserver(obs: Observer) { 
        this.observers.push(obs); 
    }
    notifyAll(msg: string) { 
        this.observers.forEach(obs => obs.update(msg)); 
    }
    completeOrder() {
        this.notifyAll("Order complete!"); 
    }
}

const order = new DrinkOrder();
const promo = new PromotionSystem();

order.addObserver(promo);
order.completeOrder();