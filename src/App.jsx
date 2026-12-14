import React, { useEffect, useState } from "react";
import { getCustomer, transaction } from "./Bank.js";
import "./App.css";

export default function App() {
    const [customer, setCustomer] = useState(null);
    const [customerMessage, setCustomerMessage] = useState("Loading customer...");
    const [balance, setBalance] = useState(5000);
    const [amount, setAmount] = useState("");
    const [message, setMessage] = useState("");
    const [busy, setBusy] = useState(false);
    const [history, setHistory] = useState([]);

    useEffect(() => {
        async function loadCustomer() {
            try {
                const data = await getCustomer();
                setCustomer(data);
            } catch (error) {
                setCustomerMessage(error.message);
            }
        }

        loadCustomer();
    }, []);

    async function handleTransaction(type) {
        setBusy(true);
        setMessage("Processing...");

        try {
            const value = Number(amount);
            const newBalance = await transaction(balance, value, type);
            setBalance(newBalance);
            setHistory(previous => [
                ...previous,
                { type, amount: value }
            ]);
            setAmount("");
            setMessage(type + " successful");
        } catch (error) {
            setMessage(error.message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <main className="bank">
            <h1>Mini Banking Module</h1>
            <p>Educational banking demo</p>

            <section>
                <h2>Customer Details</h2>
                {customer ? (
                    <div>
                        <p>Name: {customer.name}</p>
                        <p>Email: {customer.email}</p>
                    </div>
                ) : (
                    <p>{customerMessage}</p>
                )}
            </section>

            <section>
                <h2>Available Balance</h2>
                <h2>₹{balance.toLocaleString("en-IN")}</h2>
                <label htmlFor="amount">Amount (INR)</label>
                <input
                    id="amount"
                    type="number"
                    min="1"
                    step="1"
                    value={amount}
                    onChange={event => setAmount(event.target.value)}
                    disabled={busy}
                />
                <div className="buttons">
                    <button disabled={busy} onClick={() => handleTransaction("Deposit")}>
                        Deposit
                    </button>
                    <button disabled={busy} onClick={() => handleTransaction("Withdraw")}>
                        Withdraw
                    </button>
                </div>
                <p role="status">{message}</p>
            </section>

            <section>
                <h2>Transaction History</h2>
                {history.length === 0 && <p>No transactions yet.</p>}
                {history.map((item, index) => (
                    <p key={index}>
                        {item.type}: ₹{item.amount}
                    </p>
                ))}
            </section>
        </main>
    );
}
