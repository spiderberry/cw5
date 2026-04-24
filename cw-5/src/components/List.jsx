function List(props) {
  const listItems = props.items.map((item) => (
    <li key={item.name}>
      {item.name} - {item.type}
    </li>
  ));

  return <ul>{listItems}</ul>;
}

export default List;