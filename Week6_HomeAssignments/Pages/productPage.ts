import { log } from "node:console";
import { BasePage } from "./basePage";


class ProductPage extends BasePage{
    verifyPage() {
        console.log('Product Page Verified')
    }


    searchProduct() {
        console.log("Product Searched")
    }
    addToCart() {
        console.log("Product added to cart");
        
    }
}