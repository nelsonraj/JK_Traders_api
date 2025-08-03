module.exports = function (app) {
    const orderitems = require('./orders/orderitems');
    app.post("/addtodayorder", orderitems.addtodayorder);
    app.post("/updatetodayorder", orderitems.updatetodayorder);
    app.post("/getorderitems", orderitems.getorderitems);
    app.post("/getvieworderitems", orderitems.getvieworderitems);
    app.post("/updateorderitem", orderitems.updateorderitem);
    app.post("/updatepurchaseorder", orderitems.updatepurchaseorder);
    app.post("/getpurchaseorder", orderitems.getpurchaseorder);
    app.post("/getlistorderitems", orderitems.getlistorderitems);
    app.post("/removepurchaseorder", orderitems.removepurchaseorder);
    app.post("/getSalesProfit", orderitems.getSalesProfit);
    app.post("/updatebalanceamount", orderitems.updatebalanceamount);

    const dropdownlist = require('./orders/dropdownitems');
    // app.post("/getcustomerdetails", dropdownlist.getcustomerdetails);
    app.post("/getproduct", dropdownlist.getproduct);
    app.post("/getcustomer", dropdownlist.getcustomer);
    
    const stockdetails = require('./orders/stockdetails');
    app.post("/getCementStock", stockdetails.getCementStock);
    app.post("/getPurchaseSand", stockdetails.getPurchaseSand);
    app.post("/getProductsDetails", stockdetails.getProductsDetails);
    app.post("/addDebitTrxn", stockdetails.addDebitTrxn);
    app.post("/getDebitTrxn", stockdetails.getDebitTrxn);
    app.post("/addCustomer", stockdetails.addCustomer);
    app.post("/getCustomer", stockdetails.getCustomer);
    
    const dashboard = require('./dashboard/dashboard');
    app.post("/getProfit", dashboard.getProfitbymonth);
    
    const user = require('./user_service');
    app.post("/getloginvalidation", user.login);


    
    
    
    
    
    
}