import React from 'react';

class PersonForm extends React.Component {

    state = {
        clickAmount: 0
    }

    onAddClick = () => {
        this.setState({clickAmount: this.state.clickAmount + 1});
        this.props.onAddClicked();   
    }

    render() {

        const { currentPerson, onTextChange, onClearClicked} = this.props;
         const {firstName, lastName, age} = currentPerson;
        return (
            <>
            {/* <h1>Click amount: {this.state.clickAmount}</h1> */}
                <div className="row bg-light p-4 rounded mb-3">
                    <div className="col-md-3">
                        <input type="text" name='firstName' value={firstName} onChange={onTextChange} placeholder="First Name" className="form-control" />
                    </div>
                    <div className="col-md-3">
                        <input type="text" name='lastName' value={lastName} onChange={onTextChange} placeholder="Last Name" className="form-control" />
                    </div>
                    <div className="col-md-3">
                        <input type="text" name='age' value={age} onChange={onTextChange} placeholder="Age" className="form-control" />
                    </div>
                    <div className="col-md-1">
                        <button className="btn btn-primary" onClick={this.onAddClick}>Add</button>

                    </div>
                    <div className="col-md-2">
                        <button className="btn btn-warning ml-3" onClick={onClearClicked}>Clear All</button>
                    </div>
                </div>
            </>
        )
    }
}

export default PersonForm;