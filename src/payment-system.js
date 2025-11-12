/* eslint-disable max-classes-per-file */

class Payment {
  status = 'pending';
  constructor(amount, recipient){
    this.amount = amount;
    this.recipient = recipient;
  }

  process() {
    this.status = 'completed';
    return `Payment of $${this.amount} to ${this.recipient} completed`;
  }

  getDetails() {
    return `$${this.amount} to ${this.recipient} - Status: ${this.status}`;
  }
}

class CreditCardPayment extends Payment{

  constructor(amount, recipient, cardNumber){
    super(amount, recipient);
    this.cardNumber = cardNumber;
  }

  process() {
    const lastFour = `****${this.cardNumber.slice(this.cardNumber.length - 4)}`;
    return `${super.process()} via Credit Card ${lastFour}`;
  }

  getDetails() {
    const lastFour = `****${this.cardNumber.slice(this.cardNumber.length - 4)}`;
    return `${super.getDetails()} (Card: ${lastFour})`;
  }
}

class PayPalPayment {

}

const processPayments = (payments) => {

};

module.exports = {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments,
};
