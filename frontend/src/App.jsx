import React, { useState, useEffect } from "react";
import styled from "styled-components";
import axios from "axios";

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #ff9ad5, #a64dff);
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: Arial, sans-serif;
`;

const Card = styled.div`
  background: white;
  padding: 30px;
  width: 500px;
  border-radius: 15px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
`;

const Title = styled.h1`
  text-align: center;
  color: #a64dff;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  margin: 8px 0;
  border-radius: 8px;
  border: 1px solid #ddd;
  font-size: 14px;
  box-sizing: border-box;
`;

const Button = styled.button`
  width: 100%;
  padding: 12px;
  margin-top: 10px;
  border-radius: 8px;
  border: none;
  background: linear-gradient(to right, #ff6ec7, #a64dff);
  color: white;
  font-size: 16px;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;

const ExpenseList = styled.div`
  margin-top: 20px;
  max-height: 200px;
  overflow-y: auto;
`;

const ExpenseItem = styled.div`
  background: #f7e6ff;
  padding: 10px;
  margin-bottom: 8px;
  border-radius: 8px;
  font-size: 14px;
`;

function App() {
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [expenses, setExpenses] = useState([]);

  const API = "http://127.0.0.1:5000";

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const res = await axios.get(`${API}/expenses`);
        setExpenses(res.data);
      } catch (err) {
        console.error("Error fetching expenses", err);
      }
    };
    fetchExpenses();
  }, []);

  const handleAdd = async () => {
    if (!date || !category || !amount) {
      alert("Fill required fields");
      return;
    }

    await axios.post(`${API}/add_expense`, {
      date,
      category,
      amount,
      note,
    });

    setDate("");
    setCategory("");
    setAmount("");
    setNote("");

    const res = await axios.get(`${API}/expenses`);
    setExpenses(res.data);
  };

  return (
    <Container>
      <Card>
        <Title>Expense Tracker</Title>

        <Input
          placeholder="Date (DD-MM-YYYY)"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <Input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <Input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <Input
          placeholder="Note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <Button onClick={handleAdd}>Add Expense</Button>

        <ExpenseList>
          {expenses.map((exp, i) => (
            <ExpenseItem key={i}>
              {exp.date} | {exp.category} | ₹{exp.amount} | {exp.note}
            </ExpenseItem>
          ))}
        </ExpenseList>
      </Card>
    </Container>
  );
}

export default App;
