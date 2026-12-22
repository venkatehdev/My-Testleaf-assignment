class order{
    productName:string=""
    orderId:string=""
    Price:number=0   

    constructor(productName:string, orderId:string, Price:number){
        this.productName=productName
        this.orderId=orderId
        this.Price=Price
    }
    placeOrder(){
        console.log(`Order placed for ${this.productName} with orderId ${this.orderId}`)

    }

    cancelOrder(){
        console.log(`Order cancelled for ${this.productName}`)
    }
}


const obj1=new order("iPhone 16","ORD123",85000)
obj1.placeOrder()
obj1.cancelOrder()