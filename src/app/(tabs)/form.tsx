import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    View,
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { RadioButton } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Form() {
  const depts = [
    { label: "Please Select Department", value: "" },
    { label: "Civil Engineering", value: "CE" },
    { label: "Computer Education", value: "CED" },
    { label: "Electrical Engineering", value: "EE" },
    { label: "Mechanical Engineering", value: "ME" },
  ];

  const [data, setData] = useState({
    name: "",
    gender: "",
    dept: "",
    comment: "",
    isAgree: false,
  });

  

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>

        <Text style={styles.title}>Student Information Form</Text>

        <ScrollView style={styles.display}>
          <Text style={styles.displayText}>Name : {data.name}</Text>
          <Text style={styles.displayText}>Gender : {data.gender}</Text>
          <Text style={styles.displayText}>Department : {data.dept}</Text>
          <Text style={styles.displayText}>Comment : {data.comment}</Text>
          <Text style={styles.displayText}>
            Agree : {data.isAgree ? "Yes" : "No"}
          </Text>
        </ScrollView>

        <View style={styles.section}>
          <Text style={styles.label}>Name</Text>

          <TextInput
            style={styles.input}
            value={data.name}
            onChangeText={(text) =>
              setData({ ...data, name: text })
            }
            placeholder="Enter Your Name"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Gender</Text>

          <RadioButton.Group
            value={data.gender}
            onValueChange={(value) =>
              setData({ ...data, gender: value })
            }
          >
            <View style={styles.radioRow}>
              <RadioButton value="Male" />
              <Text>Male</Text>

              <RadioButton value="Female" />
              <Text>Female</Text>
            </View>
          </RadioButton.Group>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Department</Text>

          <Dropdown
            style={styles.dropdown}
            data={depts}
            labelField="label"
            valueField="value"
            placeholder="Select Department"
            value={data.dept}
            maxHeight={250}
            onChange={(item) =>
              setData({ ...data, dept: item.value })
            }
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Comment</Text>

          <TextInput
            style={styles.comment}
            multiline
            value={data.comment}
            onChangeText={(text) =>
              setData({ ...data, comment: text })
            }
            placeholder="Enter Your Comment"
          />
        </View>

        <View style={styles.switch_container}>
          <Text style={styles.label}>Do you agree?</Text>

          <Switch
            trackColor={{ false: "#BDBDBD", true: "#6366F1" }}
            thumbColor="#FFFFFF"
            value={data.isAgree}
            onValueChange={(value) =>
              setData({ ...data, isAgree: value })
            }
          />
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEF2FF",
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#4338CA",
    textAlign: "center",
    marginTop: 10,
  },

  subtitle: {
    fontSize: 15,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 25,
  },

  display: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 25,

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },

  displayText: {
    fontSize: 16,
    marginBottom: 6,
    color: "#374151",
  },

  section: {
    marginBottom: 18,
  },

  label: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 8,
    color: "#374151",
  },

  input: {
    height: 52,
    backgroundColor: "#FFF",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    paddingHorizontal: 15,
    fontSize: 16,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },

  dropdown: {
    height: 52,
    backgroundColor: "#FFF",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    paddingHorizontal: 15,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },

  radioRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",

    backgroundColor: "#FFF",
    borderRadius: 15,
    paddingVertical: 8,
    elevation: 2,
  },

  comment: {
    height: 120,
    backgroundColor: "#FFF",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    paddingHorizontal: 15,
    paddingTop: 12,
    textAlignVertical: "top",

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },

  switch_container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    backgroundColor: "#FFF",
    borderRadius: 15,
    padding: 15,

    elevation: 3,

    marginTop: 10,
  },
});
