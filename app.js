const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('views'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.post('/register', (req, res) => {

    const customer = {
        customer_name: req.body.customer_name,
        address: req.body.address,
        mobile_no: req.body.mobile_no,
        email_id: req.body.email_id
    };

    console.log(customer);

    res.send(`
        <h1>Customer Registered Successfully</h1>
        <p>Name: ${customer.customer_name}</p>
        <p>Address: ${customer.address}</p>
        <p>Mobile: ${customer.mobile_no}</p>
        <p>Email: ${customer.email_id}</p>
    `);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

























// build chatbot applications for banking using AI servies and watson assistance services and integrate it with node js application i want to do this practical in exam so guide me properly step by step to complete this practical in exam
//build and run the application on aws cloud using github as repository and configure cloud service to take the code from provided repository link:veggiFresh would like to provide a new web interface to register customers.The details are to be considered like customer_name,address,mobile no,email_id.Develop cloud native interface for this application using direct deploy in elastis beanstalk and git repository.(take language & runtime platforms as per convenience) i want to do this practical in exam so guide me properly step by step to complete this practical in exam