import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';

const HomeScreen = () => {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [editId, setEditId] = useState(null);
  const [open, setOpen] = useState(null);

  console.log(users);

  const handleDropdown = id => {
    setOpen(prev => (prev === id ? null : id));
  };

  const handleDelete = id => {
    const removeStudent = users.filter(item => item.id !== id);
    setUsers(removeStudent);
    setOpen(null);
  };

  const handleUpdate = item => {
    setEditId(item.id);
    setName(item.name);
    setAddress(item.address);
    setAge(item.age);
    setPhone(item.phone);
    setOpen(null);
  };

  const handleSubmit = () => {
    if (editId) {
      const updated = users.map(user =>
        user.id === editId
          ? {
              id: user.id,
              name,
              address,
              age,
              phone,
            }
          : user,
      );

      setUsers(updated);
      setEditId(null);
    } else {
      const createStudent = {
        id: Date.now().toString(),
        name,
        address,
        age,
        phone,
      };

      const newStudent = users.concat(createStudent);
      setUsers(newStudent);
    }
    setName('');
    setAddress('');
    setAge('');
    setPhone('');
  };


  const renderItem = ({ item }) => {
    return (
      <View style={styles.card}>
        <View style={styles.info}>
          <Text style={styles.name}>Name: {item.name}</Text>
          <Text style={styles.name}>Address: {item.address}</Text>
          <Text>Age: {item.age}</Text>
          <Text>Phone: {item.phone}</Text>
        </View>
        <View style={styles.dropContainer}>
          <TouchableOpacity
            style={styles.dotbtn}
            onPress={() => handleDropdown(item.id)}
          >
            <Text style={styles.dots}>⋮</Text>
          </TouchableOpacity>

          {open === item.id && (
            <View style={styles.dropBtn}>
              <TouchableOpacity
                style={styles.btn}
                onPress={() => handleUpdate(item)}
              >
                <Text style={styles.btntxt}>Update</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.btn}
                onPress={() => handleDelete(item?.id)}
              >
                <Text style={styles.btntxt}>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Student Registration</Text>

      <TextInput
        style={styles.input}
        placeholder="Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Address"
        value={address}
        onChangeText={setAddress}
      />
      <TextInput
        style={styles.input}
        placeholder="Age"
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />
      <TextInput
        style={styles.input}
        placeholder="Phone"
        keyboardType="numeric"
        value={phone}
        onChangeText={setPhone}
      />

      <Button title={editId ? 'Update' : 'Submit'} onPress={handleSubmit} />

      <Text style={styles.detailsHeading}>Student Details</Text>
      <View style={styles.listContainer}>
        <FlatList
          data={users}
          keyExtractor={item => item.id}
          renderItem={renderItem}
        />
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 50,
    padding: 10,
  },
  heading: {
    alignSelf: 'center',
    fontWeight: 'bold',
    fontSize: 20,
  },
  input: {
    borderWidth: 1,
    margin: 10,
  },
  detailsHeading: {
    fontWeight: '500',
    fontSize: 20,
    marginTop: 10,
    alignSelf: 'center',
  },
  card: {
    padding: 10,
    marginVertical: 5,
    marginHorizontal: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 5,
    backgroundColor: '#ffff',
    borderRadius: 5,
  },
  info: {
    flex: 1,
  },
  dropContainer: {
    position: 'relative',
  },
  dots: {
    fontSize: 20,
    fontWeight: 'bold'
  },
  btn: {
    borderWidth: 1,
    borderRadius: 5,
    padding: 4,

  },
  btntxt: {
    textAlign: 'center'
  },
  dropBtn: {
    position: 'absolute',
    top: 25,
    right: 0,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    elevation: 5,
    zIndex: 999,
    width: 120,
  },
  listContainer: {
    flex: 1,
  },
});