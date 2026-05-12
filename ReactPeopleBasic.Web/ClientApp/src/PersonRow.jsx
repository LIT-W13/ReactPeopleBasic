import React, { Component } from 'react';


class PersonRow extends Component {

    // onSelectClick = () => {
    //     this.props.onSelectClick(this.props.person.id);
    // }

    render() {
        const { firstName, lastName, age, id } = this.props.person;
        const { isSelected, onSelectClick } = this.props;
        return <tr className={+age >= 65 ? 'table-danger' : ''}>
            <td>{id}</td>
            <td>{firstName}</td>
            <td>{lastName}</td>
            <td>{age}</td>
            <td>
                <button onClick={onSelectClick} className={`btn btn-${isSelected ? 'success' : 'danger'} w-100`}>{isSelected ? 'Unselect': 'Select'}</button>
            </td>
        </tr>
    }
}

export default PersonRow;