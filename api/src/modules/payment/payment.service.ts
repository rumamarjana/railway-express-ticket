import {paymentCollection} from './payment.model.ts';


const loadAllPayments = async () =>{
    const payments = await paymentCollection.find({}).toArray();

    return payments;
}


export default { 
    loadAllPayments 
}