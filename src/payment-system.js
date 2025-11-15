/* eslint-disable max-classes-per-file */

class Payment {
  constructor(amount, recipient){
    this.amount = amount;
    this.recipient = recipient;
    this.status = 'pending';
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
    return `${super.process()} via Credit Card ${this.getLastFour()}`;
  }

  getDetails() {
    return `${super.getDetails()} (Card: ${this.getLastFour()})`;
  }

  getLastFour() {
    return `****${this.cardNumber.slice(-4)}`
  }
}

class PayPalPayment extends Payment{
  constructor(amount, recipient, email){
    super(amount, recipient);
    this.email = email;
  }

  process() {
    return `${super.process()} via PayPal (${this.email})`;
  }

  getDetails() {
    return `${super.getDetails()} (PayPal: ${this.email})`;
  }
}

const processPayments = (payments) => {
  return payments.reduce((sum, item) => {
    const totalSum = sum + item.amount;
    console.log(item.getDetails());
    console.log(item.process());
    return totalSum;
  }, 0)
};

module.exports = {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments,
};
