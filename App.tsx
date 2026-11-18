
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, ScrollView } from 'react-native';

// Defines the information that every dish must contain.
// The ID uniquely identifies each dish.
type MenuItem = {
  id: number;
  name: string;
  description: string;
  course: string;
  price: string;
};

// Stores the available courses so the same options
// can be reused throughout the application.
const courses = ['Starter', 'Main Course', 'Dessert'];


// MAIN APPLICATION

// State stores menu items and updates the screen
// when values change (React, n.d.-a).
export default function App() {

  // Stores all the menu items in an array.
  // The array starts empty.
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  // These state variables store the values entered
  // in the add and edit menu item form.
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState('Main Course');
  const [price, setPrice] = useState('');

  // Controls whether the form or main screen is displayed.
  const [showForm, setShowForm] = useState(false);

  // Stores the ID of the dish being edited.
  // Null means that a new dish is being added.
  const [editingId, setEditingId] = useState<number | null>(null);

  // Stores the search text and selected course.
  // All means that no course filter is applied.
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  // Stores success and error messages separately.
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Stores the ID of the dish waiting to be deleted.
  const [deleteId, setDeleteId] = useState<number | null>(null);

  // Provides each new menu item with a unique ID.
  const [nextId, setNextId] = useState(1);


  // RESET FORM

  // Clears the input fields and resets the form.
  // This function is reused when adding, cancelling
  // or saving a menu item.
  function resetForm() {
    setName('');
    setDescription('');
    setCourse('Main Course');
    setPrice('');
    setEditingId(null);
    setError('');
  }


  // CLEAR SEARCH AND FILTER

  // Removes the search text and selected course filter
  // so that all menu items are displayed again.
  function clearFilters() {
    setSearch('');
    setFilter('All');
  }


  // OPEN ADD MENU ITEM FORM

  // Clears previous input and messages before
  // opening the form for a new menu item.
  function openForm() {
    resetForm();
    setMessage('');
    setDeleteId(null);
    setShowForm(true);
  }


  // EDIT MENU ITEM

  // Loads the selected menu item's information
  // into the form so the chef can edit it.
  function editMenuItem(item: MenuItem) {
    setEditingId(item.id);
    setName(item.name);
    setDescription(item.description);
    setCourse(item.course);
    setPrice(item.price);

    // Clears previous messages and opens the form.
    setError('');
    setMessage('');
    setDeleteId(null);
    setShowForm(true);
  }


  // ADD AND UPDATE MENU ITEMS

  function saveMenuItem() {

    // Checks whether any required fields are empty.
    // trim() removes unnecessary spaces.
    if (!name.trim() || !description.trim() || !price.trim()) {
      setError('Please complete all fields.');
      return;
    }

    // Allows the user to enter a decimal comma or point.
    // Number() converts the price from a string to a number.
    const cleanPrice = price.trim().replace(',', '.');
    const amount = Number(cleanPrice);

    // Validates the price to prevent invalid numbers,
    // negative prices, zero and more than two decimal places.
    // Number.isFinite checks that the number is finite
    // (MDN Web Docs, n.d.-a).
    if (
      !/^\d+(\.\d{1,2})?$/.test(cleanPrice) ||
      !Number.isFinite(amount) ||
      amount <= 0 ||
      amount >= 1e21
    ) {
      setError('Enter a valid positive price with up to two decimal places.');
      return;
    }

    // Creates a menu item using the information
    // entered by the chef.
    const item: MenuItem = {

      // Keeps the original ID when editing.
      // Otherwise, assigns a new ID.
      id: editingId === null ? nextId : editingId,

      name: name.trim(),
      description: description.trim(),
      course,

      // Formats the price to two decimal places.
      price: amount.toFixed(2)
    };

    // Checks whether an existing item is being edited.
    if (editingId !== null) {

      // map() goes through the array and replaces
      // only the item with the matching ID.
      // All other items remain unchanged
      // (React, n.d.-b).
      setMenuItems(items =>
        items.map(old =>
          old.id === editingId ? item : old
        )
      );

      setMessage('Menu item updated successfully.');

    } else {

      // The spread operator copies the existing array
      // and adds the new item without changing
      // the original array (React, n.d.-b).
      setMenuItems(items => [...items, item]);

      // Increases the ID for the next menu item.
      setNextId(id => id + 1);

      setMessage('Menu item saved successfully.');
    }

    // Clears the form and filters before returning
    // to the main screen so the saved item is visible.
    resetForm();
    clearFilters();
    setShowForm(false);
  }


  // DELETE MENU ITEM

  // filter() creates a new array containing every item
  // except the item with the selected ID
  // (React, n.d.-b).
  function deleteMenuItem(id: number) {
    setMenuItems(items =>
      items.filter(item => item.id !== id)
    );

    // Removes the confirmation message.
    setDeleteId(null);

    // Informs the user that the item was deleted.
    setMessage('Menu item deleted successfully.');
  }


  // SEARCH AND FILTER MENU ITEMS

  // filter() only returns menu items that match
  // both the search text and selected course
  // (MDN Web Docs, n.d.-b).
  const visibleItems = menuItems.filter(item =>

    // toLowerCase() makes the search case-insensitive.
    // includes() allows the user to search using
    // part of a dish's name (MDN Web Docs, n.d.-c).
    item.name.toLowerCase().includes(
      search.trim().toLowerCase()
    ) &&

    // Displays every course if All is selected.
    // Otherwise, only displays the selected course.
    (filter === 'All' || item.course === filter)
  );


  // APPLICATION SCREENS

  return (
    <View style={styles.container}>

      <StatusBar style="dark" />

      {/* Conditional rendering displays either
          the add/edit form or the main menu. */}

      {showForm ? (

        // ADD AND EDIT MENU ITEM SCREEN

        <ScrollView
          style={styles.screen}
          keyboardShouldPersistTaps="handled"
        >

          {/* Changes the heading depending on
              whether the chef is adding or editing. */}

          <Text style={styles.heading}>
            {editingId === null
              ? 'Add Menu Item'
              : 'Edit Menu Item'}
          </Text>

          {/* Reuses the FormField component to
              reduce repeated TextInput code. */}

          <FormField
            label="Dish Name"
            value={name}
            onChange={setName}
          />

          <FormField
            label="Description"
            value={description}
            onChange={setDescription}
            multiline
          />

          <Text style={styles.label}>Course:</Text>

          {/* Displays the available course options. */}

          <CourseOptions
            options={courses}
            selected={course}
            onSelect={setCourse}
          />

          <FormField
            label="Price (R)"
            value={price}
            onChange={setPrice}
            isPrice
          />

          {/* Only displays an error message
              when validation fails. */}

          {error !== '' && (
            <Text
              accessibilityRole="alert"
              style={styles.error}
            >
              {error}
            </Text>
          )}

          {/* Changes the button title depending on
              whether an item is being added or edited. */}

          <View style={styles.buttonSpace}>
            <Button
              color="#234E70"
              title={
                editingId === null
                  ? 'Save Menu Item'
                  : 'Update Menu Item'
              }
              onPress={saveMenuItem}
            />
          </View>

          {/* Cancels the form and returns to
              the main screen without saving. */}

          <Button
            color="#234E70"
            title="Cancel"
            onPress={() => {
              resetForm();
              setShowForm(false);
            }}
          />

        </ScrollView>

      ) : (

        // MAIN MENU SCREEN

        // ScrollView allows the user to scroll
        // when content exceeds the screen size
        // (React Native, n.d.-a).

        <ScrollView
          style={styles.screen}
          contentContainerStyle={{ paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
        >

          <Text style={styles.heading}>
            Chef Menu Manager
          </Text>

          {/* Passes the complete menu array to the
              statistics component so that statistics
              are not affected by search filters. */}

          <MenuStatistics menuItems={menuItems} />

          {/* Opens the form for adding a new item. */}

          <Button
            color="#234E70"
            title="Add Menu Item"
            onPress={openForm}
          />

          {/* Displays success messages after adding,
              updating or deleting a menu item. */}

          {message !== '' && (
            <Text
              accessibilityRole="alert"
              style={styles.message}
            >
              {message}
            </Text>
          )}


          {/* SEARCH MENU ITEMS */}

          <Text style={styles.label}>
            Search Menu Items
          </Text>

          {/* Updates the search state as the user types,
              automatically refreshing the menu results. */}

          <TextInput
            style={styles.input}
            placeholder="Search by dish name"
            accessibilityLabel="Search by dish name"
            value={search}
            onChangeText={setSearch}
          />


          {/* FILTER MENU ITEMS */}

          <Text style={styles.label}>
            Filter by Course
          </Text>

          {/* Reuses CourseOptions and adds All
              to allow every course to be displayed. */}

          <CourseOptions
            options={['All', ...courses]}
            selected={filter}
            onSelect={setFilter}
            compact
          />

          {/* Resets both the search and course filter. */}

          <Button
            color="#234E70"
            title="Clear Search and Filter"
            onPress={clearFilters}
          />


          {/* DISPLAY MENU ITEMS */}

          <View style={styles.list}>

            {/* Displays the number of visible items. */}

            <Text style={styles.subheading}>
              Menu Items ({visibleItems.length})
            </Text>

            {/* Displays a different message depending
                on whether the menu is empty or no
                search results were found. */}

            {visibleItems.length === 0 && (
              <Text style={styles.emptyText}>
                {menuItems.length === 0
                  ? 'No menu items added yet.'
                  : 'No matching menu items found.'}
              </Text>
            )}

            {/* map() loops through the visible menu
                items and creates a card for each item.
                The ID is used as a unique React key. */}

            {visibleItems.map(item => (

              <MenuCard
                key={item.id}
                item={item}
                confirming={deleteId === item.id}

                onEdit={() => editMenuItem(item)}

                onDelete={() => {
                  setDeleteId(item.id);
                  setMessage('');
                }}

                onConfirm={() => deleteMenuItem(item.id)}

                onCancel={() => setDeleteId(null)}
              />

            ))}

          </View>

        </ScrollView>

      )}

    </View>
  );
}


// REUSABLE FORM FIELD COMPONENT

// This component reduces repeated TextInput code
// by allowing different labels and values to be passed
// into the same component (React Native, n.d.-b).

function FormField({
  label,
  value,
  onChange,
  multiline = false,
  isPrice = false
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  isPrice?: boolean;
}) {

  return (
    <View>

      <Text style={styles.label}>
        {label}:
      </Text>

      {/* value displays the current state value.
          onChangeText updates the state when typing.
          Price fields use a decimal keyboard. */}

      <TextInput
        style={[
          styles.input,
          multiline && styles.descriptionInput
        ]}
        placeholder={'Enter ' + label.toLowerCase()}
        accessibilityLabel={label}
        value={value}
        onChangeText={onChange}
        multiline={multiline}
        keyboardType={isPrice ? 'decimal-pad' : 'default'}
      />

    </View>
  );
}


// REUSABLE COURSE OPTIONS COMPONENT

// This component displays course options for both
// the add/edit form and the search filter.

function CourseOptions({
  options,
  selected,
  onSelect,
  compact = false
}: {
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
  compact?: boolean;
}) {

  return (

    // Compact mode displays the filter options
    // next to each other instead of vertically.

    <View style={compact ? styles.filterRow : undefined}>

      {/* Loops through the course options and
          highlights the currently selected course. */}

      {options.map(option => (

        <Text
          key={option}
          accessibilityRole="button"
          accessibilityState={{
            selected: selected === option
          }}

          style={[
            compact
              ? styles.filterOption
              : styles.courseOption,

            selected === option && styles.selectedCourse
          ]}

          onPress={() => onSelect(option)}
        >

          {/* Displays a filled circle for the
              selected course and an empty circle
              for the other options. */}

          {selected === option ? '● ' : '○ '}
          {option}

        </Text>

      ))}

    </View>
  );
}


// MENU STATISTICS COMPONENT

// Calculates and displays information about
// all the menu items in the application.

function MenuStatistics({
  menuItems
}: {
  menuItems: MenuItem[];
}) {

  // length counts the total number of items
  // stored in the menu array.
  const total = menuItems.length;

  // reduce() adds all the menu item prices together.
  // Number() converts each price string into a number.
  // The calculation starts at zero
  // (MDN Web Docs, n.d.-d).
  const totalPrice = menuItems.reduce(
    (sum, item) => sum + Number(item.price),
    0
  );

  // Calculates the average price by dividing
  // the total price by the number of items.
  // Returns zero when the menu is empty
  // to prevent division by zero.
  const average = total === 0
    ? 0
    : totalPrice / total;

  return (

    <View style={styles.statistics}>

      <Text style={styles.itemName}>
        Menu Statistics
      </Text>

      <Text>
        Total menu items: {total}
      </Text>

      {/* Formats the average price to two
          decimal places. */}

      <Text>
        Average price: R{average.toFixed(2)}
      </Text>

      {/* Loops through each course and uses filter()
          to count the number of items in that course. */}

      {courses.map(course => (

        <Text key={course}>
          {course}: {
            menuItems.filter(
              item => item.course === course
            ).length
          }
        </Text>

      ))}

    </View>
  );
}


// REUSABLE MENU CARD COMPONENT

// Displays the information of an individual dish
// together with edit and delete buttons
// (React Native, n.d.-c).

function MenuCard({
  item,
  confirming,
  onEdit,
  onDelete,
  onConfirm,
  onCancel
}: {
  item: MenuItem;
  confirming: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onConfirm: () => void;
  onCancel: () => void;
}) {

  return (

    <View style={styles.menuCard}>

      {/* Displays the menu item's information. */}

      <Text style={styles.itemName}>
        {item.name}
      </Text>

      <Text>
        {item.description}
      </Text>

      <Text>
        Course: {item.course}
      </Text>

      <Text style={styles.price}>
        Price: R{item.price}
      </Text>

      {/* Displays a confirmation message before
          deleting to prevent accidental deletion. */}

      {confirming && (

        <Text style={styles.error}>
          Delete this menu item? This cannot be undone.
        </Text>

      )}

      <View style={styles.actions}>

        {/* Changes the Edit button to Cancel
            when delete confirmation is active. */}

        <View style={styles.action}>

          <Button
            color="#234E70"
            title={confirming ? 'Cancel' : 'Edit'}
            onPress={confirming ? onCancel : onEdit}
          />

        </View>

        {/* Changes Delete to Confirm Delete
            when the user requests deletion. */}

        <View style={styles.action}>

          <Button
            color="#B00020"
            title={confirming ? 'Confirm Delete' : 'Delete'}
            onPress={confirming ? onConfirm : onDelete}
          />

        </View>

      </View>

    </View>
  );
}


// APPLICATION STYLING

// StyleSheet.create groups the application's styles
// and keeps the design consistent across screens
// (React Native, n.d.-d).

const styles = StyleSheet.create({

  // MAIN CONTAINER

  // flex: 1 allows the container to fill
  // the available screen space.
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 40
  },

  screen: {
    flex: 1,
    padding: 20
  },


  // HEADINGS AND LABELS

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#234E70',
    marginBottom: 15
  },

  subheading: {
    fontSize: 19,
    marginBottom: 15
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 6
  },


  // INPUT FIELDS

  // Shared input styling keeps the add, edit
  // and search fields consistent.
  input: {
    borderWidth: 1,
    borderColor: '#AAAAAA',
    borderRadius: 5,
    padding: 10,
    fontSize: 16
  },

  // Provides additional space for longer descriptions.
  descriptionInput: {
    height: 90,
    textAlignVertical: 'top'
  },


  // MENU STATISTICS

  // Uses a light blue background to separate
  // the statistics from the rest of the screen.
  statistics: {
    backgroundColor: '#DCEAF5',
    padding: 15,
    borderRadius: 6,
    marginBottom: 15
  },


  // MENU ITEM LIST

  list: {
    marginTop: 15
  },

  // Displays each menu item inside a separate
  // card with padding and rounded corners.
  menuCard: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 6,
    marginBottom: 12,
    backgroundColor: '#F8FAFC'
  },

  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#234E70',
    marginBottom: 5
  },

  price: {
    fontWeight: 'bold',
    marginTop: 5
  },

  emptyText: {
    marginTop: 20,
    fontSize: 16
  },


  // COURSE OPTIONS

  courseOption: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 5,
    marginBottom: 8
  },

  // Highlights the selected course using
  // the original blue colour scheme.
  selectedCourse: {
    backgroundColor: '#DCEAF5',
    borderColor: '#234E70'
  },


  // SEARCH FILTERS

  // flexDirection displays the filters horizontally.
  // flexWrap allows them to move onto another row
  // when there is not enough space.
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginVertical: 10
  },

  filterOption: {
    padding: 9,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 5
  },


  // BUTTONS

  // Places the Edit and Delete buttons
  // next to each other.
  actions: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 10
  },

  // Gives both buttons equal space.
  action: {
    flex: 1
  },

  buttonSpace: {
    marginTop: 20,
    marginBottom: 12
  },


  // SUCCESS AND ERROR MESSAGES

  // Green indicates a successful action.
  message: {
    color: '#17643A',
    marginVertical: 10,
    fontWeight: 'bold'
  },

  // Red indicates an error or warning.
  error: {
    color: '#B00020',
    marginTop: 10
  }

});


/*

REFERENCE LIST (Harvard Style)

MDN Web Docs. n.d.-a. Number.isFinite(). [Online].
Available at:
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isFinite
[Accessed 17 November 2026].

MDN Web Docs. n.d.-b. Array.prototype.filter(). [Online].
Available at:
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
[Accessed 17 November 2026].

MDN Web Docs. n.d.-c. String.prototype.includes(). [Online].
Available at:
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes
[Accessed 17 November 2026].

MDN Web Docs. n.d.-d. Array.prototype.reduce(). [Online].
Available at:
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce
[Accessed 17 November 2026].

React. n.d.-a. useState. [Online].
Available at:
https://react.dev/reference/react/useState
[Accessed 17 November 2026].

React. n.d.-b. Updating Arrays in State. [Online].
Available at:
https://react.dev/learn/updating-arrays-in-state
[Accessed 17 November 2026].

React Native. n.d.-a. ScrollView. [Online].
Available at:
https://reactnative.dev/docs/scrollview
[Accessed 17 November 2026].

React Native. n.d.-b. TextInput. [Online].
Available at:
https://reactnative.dev/docs/textinput
[Accessed 17 November 2026].

React Native. n.d.-c. Button. [Online].
Available at:
https://reactnative.dev/docs/button
[Accessed 17 November 2026].

React Native. n.d.-d. StyleSheet. [Online].
Available at:
https://reactnative.dev/docs/stylesheet
[Accessed 17 November 2026].

*/
