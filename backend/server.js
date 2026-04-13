const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let users = [];
let cars = [];
let messages = [];
let watchers = {}; // OBSERVER

// BUILDER PATTERN
class CarBuilder {
  constructor() {
    this.car = {};
  }

  setOwner(owner){ this.car.owner = owner; return this; }
  setModel(model){ this.car.model = model; return this; }
  setYear(year){ this.car.year = year; return this; }
  setMileage(mileage){ this.car.mileage = mileage; return this; }
  setLocation(location){ this.car.location = location; return this; }
  setPrice(price){ this.car.price = price; return this; }
  setAvailability(from,to){
    this.car.availableFrom = from;
    this.car.availableTo = to;
    return this;
  }

  build(){
    this.car.id = Date.now();
    this.car.booked = false;
    return this.car;
  }
}

// PROXY PATTERN
class PaymentService {
  pay(amount) {
    return `Payment of $${amount} processed`;
  }
}

class PaymentProxy {
  constructor() {
    this.service = new PaymentService();
  }

  pay(amount) {
    console.log("Validating payment...");
    if (amount <= 0) return "Invalid amount";
    return this.service.pay(amount);
  }
}

const paymentProxy = new PaymentProxy();

// AUTH
app.post("/register",(req,res)=>{
  users.push(req.body);
  res.send("Registered");
});

app.post("/login",(req,res)=>{
  const user = users.find(u=>u.email===req.body.email && u.password===req.body.password);
  if(user) res.json(user);
  else res.status(401).send("Invalid");
});

// CAR ROUTES
app.get("/cars",(req,res)=>{
  res.json(cars);
});

app.post("/cars",(req,res)=>{
  const { owner, model, year, mileage, location, price, availableFrom, availableTo } = req.body;

  const car = new CarBuilder()
    .setOwner(owner)
    .setModel(model)
    .setYear(year)
    .setMileage(mileage)
    .setLocation(location)
    .setPrice(price)
    .setAvailability(availableFrom, availableTo)
    .build();

  cars.push(car);
  res.send("Car added");
});

// BOOKING (OBSERVER)
app.post("/book",(req,res)=>{
  const { carId } = req.body;

  const car = cars.find(c=>c.id==carId);

  if(car.booked){
    return res.send("Already booked");
  }

  car.booked = true;

  // Notify watchers (Observer)
  if (watchers[car.id]) {
    watchers[car.id].forEach(u=>{
      messages.push({
        from:"system",
        to:u,
        text:`Car ${car.model} has been booked`
      });
    });
  }

  res.send("Booked");
});

// WATCH (Observer)
app.post("/watch",(req,res)=>{
  const { carId, user } = req.body;

  if(!watchers[carId]) watchers[carId]=[];

  watchers[carId].push(user);

  res.send("Watching car");
});

// MESSAGES
app.get("/messages/:u1/:u2",(req,res)=>{
  const {u1,u2} = req.params;

  res.json(
    messages.filter(m =>
      (m.from===u1 && m.to===u2) ||
      (m.from===u2 && m.to===u1)
    )
  );
});

app.post("/messages",(req,res)=>{
  messages.push(req.body);
  res.send("Sent");
});

// PAYMENT (Proxy)
app.post("/pay",(req,res)=>{
  const result = paymentProxy.pay(req.body.amount);
  res.send(result);
});

// RECOVERY (CHAIN SIMPLIFIED)
app.post("/recover",(req,res)=>{
  const { email, a1, a2, a3 } = req.body;

  const user = users.find(u=>u.email===email);

  if(!user) return res.send("User not found");

  if(a1===user.a1 && a2===user.a2 && a3===user.a3){
    return res.send(`Password: ${user.password}`);
  }

  res.send("Incorrect answers");
});

app.listen(5000,()=>console.log("Server running"));