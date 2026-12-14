// Fetch sample customer details from an API.
export async function getCustomer() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users/1"
    );

    if (!response.ok) {
        throw new Error("Unable to load customer");
    }

    return await response.json();
}

// Promise simulates an asynchronous bank transaction.
export function transaction(balance, amount, type) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!Number.isSafeInteger(amount) || amount <= 0) {
                reject(new Error("Enter a positive whole amount"));
            } else if (type === "Withdraw" && amount > balance) {
                reject(new Error("Insufficient balance"));
            } else if (type === "Deposit" && Number.isSafeInteger(balance + amount)) {
                resolve(balance + amount);
            } else if (type === "Withdraw") {
                resolve(balance - amount);
            } else {
                reject(new Error("Invalid transaction"));
            }
        }, 500);
    });
}
