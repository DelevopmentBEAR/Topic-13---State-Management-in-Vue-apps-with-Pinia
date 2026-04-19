import {defineStore} from 'pinia'
import {ref, computed} from 'vue'

// Define the students store using Pinia
export const useStudentStore = defineStore('students', () => {

    // studentList is a reactive reference that holds an array of student objects
    const studentList = ref([
        {name: 'A. Student', starID: 's1234567', isPresent: true},
        {name: 'B. Student', starID: 's2345678', isPresent: false},
    ])

    // mostRecentStudent is a reactive reference that holds the most recently added student
    const mostRecentStudent = ref ({}) // empty object

    // addStudent takes a student object as an argument and adds it to the studentList
    function addStudent(student) {
        studentList.value.push(student) // add the new student to the studentList array
        mostRecentStudent.value = student // update mostRecentStudent to the newly added student
    }

    // deleteStudent takes a student object as an argument and removes it from the studentList
    function deleteStudent(studentToDelete) {
        // Filter out the student to delete from the studentList array
        studentList.value = studentList.value.filter( (student) => {
            // Return true for all students that are not the student to delete, effectively removing it from the list
            return studentToDelete !== student
        })
        mostRecentStudent.value = {} // reset mostRecentStudent to an empty object after deletion
    }

    // arrivedOrLeft takes a student object as an argument and updates the mostRecentStudent to that student
    function arrivedOrLeft(student) {
        mostRecentStudent.value = student
    }

    // studentCount is a computed property that returns the number of students in the studentList
    const studentCount = computed(() => {
        return studentList.value.length
    })

    // sortedStudentList is a computed property that returns a new array of students sorted alphabetically by name
    const sortedStudentList = computed(() => {
        return studentList.value.toSorted((a, b) => {
            return a.name.localeCompare(b.name) 
        })
    })
        

    // Return the state and any computed properties or actions that you want to expose from the store
    return {
        // reactive data
        studentList,
        mostRecentStudent,

        // functions
        addStudent,
        deleteStudent,
        arrivedOrLeft,

        // computed properties
        studentCount,
        sortedStudentList,
    }
})