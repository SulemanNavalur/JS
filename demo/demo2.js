/*
PromoCode: JUMBO
30%0ff on the amount | amount must be greater than 150

PromoCode: BINGO
50% off on amount greater than 300 but upto 200
*/

let amount = 500;
let promoCode = "BINGO";

if(promoCode == "JUMBO" && amount > 150){
    let discount = 0.30*amount;
    amount -= discount;
    console.log ("Discount is: "+discount);
    console. log("Promo Code Applied. Please Pay: "+amount);
}else if(promoCode == "BINGO" && amount > 300){
        let discount = 0.50*amount;

        if(discount > 200){
            discount = 200;
        }

        amount -= discount;
        console.log("Discount is: "+discount);
        console.log("Promo Code [BINGO] Applied. Please Pay: "+amount);
}else{
    console. log ("Inavlid Promo Code or Ammount Insufficient")
}