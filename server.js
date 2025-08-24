import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors({
        origin: 'http://localhost:8081' // Allow requests from this origin
    }));

let deliveries = [
  { id: 1, address: '123 Street', milkType: 'Cow Milk', quantity: '1L' },
  { id: 2, address: '456 Street', milkType: 'Goat Milk', quantity: '3L' },
  { id: 3, address: '789 Street', milkType: 'Bull Milk', quantity: '2L' },
];

app.get('/api/deliveries', (req, res) => {
    res.json(deliveries);
});

app.listen(PORT, () => {
    console.log(`Server is listening on http://localhost:${PORT}/api/deliveries`);
});
