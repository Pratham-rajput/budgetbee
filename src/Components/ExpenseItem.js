import React from "react";

const ExpenseItem = ({expense,onDelete,onEdit}) =>{
    return(
        <tr>
            <td>{expense.name}</td>
            <td>{expense.amount.toFixed(2)}</td>
            <td>{expense.category}</td>
            <td>{expense.date}</td>
            <td>
                <button className="edit-btn" onClick={()=> onEdit(expense.id)}>Edit</button>
                <button className ="delete-btn" onClick={()=> onDelete(expense.id)}>Delete</button>
            </td>
        </tr>
    );
};
export default ExpenseItem;