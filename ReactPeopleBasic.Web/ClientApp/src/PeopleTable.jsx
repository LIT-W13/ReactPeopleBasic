import React, { Component } from 'react';
import PersonForm from './PersonForm';
import PersonRow from './PersonRow';
import { v4 as uuidv4 } from "uuid";
import { current, produce } from "immer"


class PeopleTable extends Component {

    state = {
        people: [],
        currentPerson: {
            firstName: '',
            lastName: '',
            age: '',
        },
        selectedPeople: []
    }

    onTextChange = e => {
        // const copy = { ...this.state.currentPerson };
        // copy[e.target.name] = e.target.value;
        // this.setState({ currentPerson: copy });

        const nextState = produce(this.state, draft => {
            draft.currentPerson[e.target.name] = e.target.value;
        });

        this.setState(nextState);
    }


    onClearClicked = () => {
        this.setState({
            currentPerson: { firstName: '', lastName: '', age: '' },
            people: []
        });
    }

    onAddClicked = () => {
        // const { firstName, lastName, age } = this.state.currentPerson;
        // this.setState({
        //     people: [...this.state.people, { firstName, lastName, age, id: uuidv4() }],
        //     currentPerson: { firstName: '', lastName: '', age: '' }
        // });

        const { firstName, lastName, age } = this.state.currentPerson;
        const nextState = produce(this.state, draft => {
            draft.people.push({ firstName, lastName, age, id: uuidv4() });
            draft.currentPerson = {
                firstName: '',
                lastName: '',
                age: ''
            }
        })

        this.setState(nextState);
    }


    onSelectClick = (person) => {
        if (this.state.selectedPeople.includes(person.id)) {
            const filtered = this.state.selectedPeople.filter(id => id !== person.id);
            this.setState({ selectedPeople: filtered })
        }
        else {
            const copy = [...this.state.selectedPeople, person.id];
            this.setState({ selectedPeople: copy });
        }
    }

    getContent = () => {
        if (!this.state.people.length) {
            return <h1> No people!</h1>
        }

        return <table className='table table-hover table-striped table-bordered'>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Age</th>
                    <th>Selection</th>
                </tr>
            </thead>
            <tbody>
                {this.state.people.map((p) => <PersonRow key={p.id}
                    onSelectClick={() => this.onSelectClick(p)}
                    isSelected={this.state.selectedPeople.includes(p.id)}
                    person={p} />)}
            </tbody>

        </table>
    }

    render() {

        const { firstName, lastName, age } = this.state;
        return (
            <div className='container' style={{ marginTop: 60 }}>
                {/* <pre className="bg-dark text-light p-3 rounded overflow-auto">
                    <code>
                        {JSON.stringify(this.state, null, 2)}
                    </code>
                </pre> */}
                <h1>Selected Count: {this.state.selectedPeople.length}</h1>
                <PersonForm
                    onTextChange={this.onTextChange}
                    currentPerson={this.state.currentPerson}
                    onAddClicked={this.onAddClicked}
                    onClearClicked={this.onClearClicked}
                />
                {!this.state.people.length && <h1> No people!</h1>}
                {Boolean(this.state.people.length) && <table className='table table-hover table-striped table-bordered'>
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Age</th>
                            <th>Selection</th>
                        </tr>
                    </thead>
                    <tbody>
                        {this.state.people.map((p) => <PersonRow key={p.id}
                            onSelectClick={() => this.onSelectClick(p)}
                            isSelected={this.state.selectedPeople.includes(p.id)}
                            person={p} />)}
                    </tbody>

                </table>}

            </div>
        )
    }
}

export default PeopleTable;