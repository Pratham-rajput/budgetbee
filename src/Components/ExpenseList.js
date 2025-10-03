import React from "react";
import ExpenseForm from "./ExpenseForm";
import ExpenseItem from "./ExpenseItem";

const ExpenseList = ({expenses,onDelete,onEdit})=>{
    return(
        <table>
            <thead>
                <tr>
                    <th>Expense Item</th>
                    <th>Amount</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {expenses.map((expense)=>(
                    <ExpenseItem
                    key={expense.id}
                    expense={expense}
                    onDelete={onDelete}
                    onEdit={onEdit}
                    />
                ))}
            </tbody>
        </table>
    );
};
export default ExpenseList;