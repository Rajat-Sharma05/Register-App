import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';

const DetailsScreen = ({ route, navigation }) => {
  const [open, setOpen] = useState(null);
  const [students, setStudent] = useState(route.params.newStudent || []);

  const handleDropdown = (id) => {
  setOpen(prev => (prev === id ? null : id));
};



  const handleUpdate = (item) => {
      navigation.navigate('HomeScreen', { editUser: item, allStudents: students})
  };


  const handleDelete = (id) => {
    const removeStudent = students.filter(item=> item.id !== id)
    setStudent(removeStudent)
  };

  // const addnewStudent = () => {
  //   navigation.goBack()
  // };

  useEffect(() => {
    if (route.params?.newStudent) {
      setStudent(route.params.newStudent);
    }
  }, [route.params?.newStudent]);



  const renderItem = ({ item }) => {
    return (
      <View style={styles.card}>
        <View>
          <Text style={styles.name}>Name: {item.name}</Text>
          <Text style={styles.name}>Address: {item.address}</Text>
          <Text>Age: {item.age}</Text>
          <Text>Phone: {item.phone}</Text>
        </View>
        <View style={styles.dropContainer}>
          <View style={styles.drop}>
            <TouchableOpacity style={styles.dotbtn} onPress={()=> handleDropdown(item.id)}>
              <Text style={styles.dots}>⋮</Text>
            </TouchableOpacity>
          </View>
          {open === item.id && (
            <View style={styles.dropBtn}>
              <TouchableOpacity style={styles.btn}
              onPress={()=> handleUpdate(item)}
              >
                <Text>update</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.btn}
                onPress={() => handleDelete(item?.id)}
              >
                <Text>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Student Details</Text>
      <FlatList
        data={students}
        keyExtractor={item => item.id}
        renderItem={renderItem}
      />

      <Button title="Add New Student" onPress={()=> navigation.navigate('HomeScreen')} />
    </View>
  );
};

export default DetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    backgroundColor: '#e4d0d0ff'
  },
  headingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heading: {
    fontWeight: '500',
    fontSize: 20,
    marginLeft: 80,
  },
  card: {
    padding: 10,
    margin: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 5,
    backgroundColor: '#ffff',
    borderRadius: 5,
  },
  dots: {
    fontSize: 20,
  },
  dropBtn: {
    backgroundColor: '#ffff',
  },
  btn: {
    borderWidth: 1,
  },
});