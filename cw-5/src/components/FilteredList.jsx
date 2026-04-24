import React, { Component } from 'react';
import List from './List';
import { DropdownButton, Dropdown } from 'react-bootstrap';

class FilteredList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      search: "",
      type: "All"
    };
  }

    onFilter = (eventKey) => {
        this.setState({type: eventKey});
    }

    onSearch = (event) => {
        this.setState({ search: event.target.value.toLowerCase() });
    }

    filterItem = (item) => {
        const matchesSearch = item.name
            .toLowerCase()
            .search(this.state.search) !== -1;
        const matchesType = this.state.type === "All" 
            || item.type === this.state.type;
        return matchesSearch && matchesType;
    }

    render() {
        const filteredItems = this.props.items.filter(this.filterItem);
        
        return (
            <div className="filter-list">
                <h1>Produce Search</h1>
                <input type="text" placeholder="Search" onChange={this.onSearch}/>

                <DropdownButton title="Filter" onSelect={this.onFilter}>
                    <Dropdown.Item eventKey="All">All</Dropdown.Item>
                    <Dropdown.Item eventKey="Fruit">Fruit</Dropdown.Item>
                    <Dropdown.Item eventKey="Vegetable">Vegetables</Dropdown.Item>
                </DropdownButton>

                <List items={filteredItems}/>
            </div>
        );
    }
}

export default FilteredList;