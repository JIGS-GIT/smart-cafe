let choice;
let subchoice;
let price = 0,total = 0, items= 0;
let subtotal = 0,gst,discount = 0;
let orderedPrices = [];
do{
    console.log("Smart Café Billing System");
    console.log("press 1 for Place Order");
    console.log("press 2 for View Bill");
    console.log("press 3 for Apply Discount");
    console.log("press 4 for Change Café Password");
    console.log("press 5 for Café Report");
    console.log("press 0 for Exit");
    choice = parseInt(prompt("Enter your choice:-"));

    if(choice == 1){
        do{ 
            console.log("order Menu");
            console.log("press 1 for Coffee");
            console.log("press 2 for  Tea");
            console.log("press 3 for Sandwich");
            console.log("press 4 for Pastry");
            console.log("press 0 for main menu");
            subchoice = parseInt(prompt("Enter your choice:-"));
            if(subchoice == 1){
                price = 80;
                console.log(`you ordered coffee.price ₹:${price}`);
                total += price;
                items++;
                orderedPrices.push(price);
                console.log(`Current Total ₹:${total}`);
            }
            else if(subchoice == 2){
                price = 50;
                console.log(`you ordered Tea.price ₹:${price}`);
                total += price;
                items++;
                orderedPrices.push(price);
                console.log(`Current Total ₹:${total}`);
            }
             else if(subchoice == 3){
                price = 100;
                console.log(`you ordered Sandwich.price ₹:${price}`);
                total += price;
                items++;
                orderedPrices.push(price);
                console.log(`Current Total ₹:${total}`);
            }
             else if(subchoice == 4){
                price = 150;
                console.log(`you ordered Pastry.price ₹:${price}`);
                total += price;
                items++;
                orderedPrices.push(price);
                console.log(`Current Total ₹:${total}`);
            }
             else if(subchoice == 0){
                console.log("main menu");
            }else{ 
                console.log("Invalid choice");
            }

        }while(subchoice != 0);
    }
    else if(choice == 2){
        subtotal = total - discount;
        document.writeln(`your subtotal ₹:${subtotal}`);
        gst = (subtotal * 5) / 100;
        document.writeln(`GST 5% of subtotal ₹:${gst}`);
        document.writeln(`Grand Total ₹:${subtotal + gst}`);
    }
    else if(choice == 3){
        subtotal = total;
        if(subtotal > 1000){
            console.log("20% Discount");
            subtotal = total;
            console.log(`your subtotal ₹:${subtotal}`);
            discount = (subtotal * 20) / 100;
            console.log(`Discount 20% of your bill is ₹:${discount}`);
            console.log(`Final Amount ₹:${subtotal - discount}`);
        }
        else if(subtotal >= 500 && subtotal <= 1000){
            console.log("10% Discount");
            subtotal = total;
            console.log(`your subtotal ₹:${subtotal}`);
            discount = (subtotal * 10) / 100;
            console.log(`Discount 10% of your bill is ₹:${discount}`);
            console.log(`Final Amount ₹:${subtotal - discount}`);
        }
        else{
            console.log("No Discount offer");
        }
    }
    else if(choice == 4){
            var password = 1234;
            var oldpassword = parseInt(prompt("Enter your Old Password:"));
            var newpassword = parseInt(prompt("Enter your New Password:"));
            var confirm_password = parseInt(prompt("Please Confirm your New Password:"));

            if(password === oldpassword){
                if(newpassword != oldpassword){
                    if(newpassword === confirm_password){
                    password = newpassword;
                    console.log("Password changed successfully.");
                    console.log("Your Password is:",password);
                }else{
                    console.log(" New Passwords and confirm password do not match.");
                }
                }else{
                    console.log(" New Passwords and old password is same.")
                }
            }
            else{
                console.log("Your old Passwords do not match.");
            }
    }
    else if(choice == 5){
          console.log(`Total Items Sold: ${items}`);
          if (orderedPrices.length > 0) {
            let lowest = Math.min(...orderedPrices);
            let highest = Math.max(...orderedPrices);
            let sum = orderedPrices.reduce((a, b) => a + b, 0);
            let avg = sum / orderedPrices.length;
            console.log("Highest Price Item: ₹" + highest);
            console.log("Lowest Price Item: ₹" + lowest);
            console.log("Average Item Price: ₹" + avg.toFixed(2));
        } else {
            console.log("No items sold yet.");
        }
    }
}while(choice != 0);


