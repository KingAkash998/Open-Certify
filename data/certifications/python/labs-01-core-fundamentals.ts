import type { Lab } from "@/types/learning";

// Mini projects for module 1. Each one comes right after the lesson that teaches what it needs.
export const pythonModule01Labs: Lab[] = [
  {
    id: "lab-01-01",
    slug: "lab-student-record-card",
    afterLesson: "variables-types-object-model",
    title: "Lab: Student Record Card",
    overview: "Store a student's details in variables and print them as a neat record card.",
    difficulty: "Beginner",
    estimatedMinutes: 20,
    language: "python",
    scenario:
      "A school office keeps a paper card for every student. You will build the first version of the digital card: a program that keeps one student's name, roll number and marks in variables and prints the card.",
    requirements: [
      "Read the student's name, roll number, and the marks of three subjects. Each value is on its own line.",
      "Keep them in variables: name (str), roll_no (int), and three integer marks.",
      "Calculate the total out of 300 and the percentage, shown with one decimal place.",
      "Print exactly: Student Record, then Name: ..., Roll No: ..., Total: .../300, and Percentage: ...%",
    ],
    starterCode: `# Student Record Card
# Read the details, keep them in variables, then print the card.

name = input()
roll_no = int(input())
# TODO: read the marks of the three subjects as integers

# TODO: calculate the total and the percentage

# TODO: print the card in the format shown in the requirements
`,
    hints: [
      "input() always gives you text. Use int() to turn a line into a number.",
      "The total is the three marks added together. The percentage is total * 100 / 300.",
      "An f-string such as f\"{percentage:.1f}\" prints a number with one decimal place.",
    ],
    solution: `name = input()
roll_no = int(input())
marks_1 = int(input())
marks_2 = int(input())
marks_3 = int(input())

total = marks_1 + marks_2 + marks_3
percentage = total * 100 / 300

print("Student Record")
print(f"Name: {name}")
print(f"Roll No: {roll_no}")
print(f"Total: {total}/300")
print(f"Percentage: {percentage:.1f}%")
`,
    tests: [
      {
        name: "Ali, 80 percent",
        stdin: "Ali\n101\n80\n90\n70",
        expected: "Student Record\nName: Ali\nRoll No: 101\nTotal: 240/300\nPercentage: 80.0%",
      },
      {
        name: "Another student",
        stdin: "Sara\n205\n95\n88\n91",
        expected: "Student Record\nName: Sara\nRoll No: 205\nTotal: 274/300\nPercentage: 91.3%",
        hidden: true,
      },
      {
        name: "Low marks",
        stdin: "Hamza\n7\n33\n40\n41",
        expected: "Student Record\nName: Hamza\nRoll No: 7\nTotal: 114/300\nPercentage: 38.0%",
        hidden: true,
      },
    ],
  },
  {
    id: "lab-01-02",
    slug: "lab-marks-entry-grade-report",
    afterLesson: "control-flow-iteration-protocols",
    title: "Lab: Marks Entry and Grade Report",
    overview: "Read marks in a loop, then print a class report with the average and a grade.",
    difficulty: "Beginner",
    estimatedMinutes: 25,
    language: "python",
    scenario:
      "After an exam, a teacher types in the marks one by one. Your program collects them until the teacher types done, and then prints a short report for the class.",
    requirements: [
      "Read one mark per line until the line is done.",
      "If no marks were entered, print: No marks entered",
      "Otherwise print these lines: Students: <count>, Average: <average with one decimal>, Highest: <highest>, Lowest: <lowest>, Grade: <grade>",
      "The grade is A for an average of 80 or more, B for 70 or more, C for 60 or more, and F otherwise.",
    ],
    starterCode: `# Marks Entry and Grade Report
# Read marks one per line until the word done, then print the report.

marks = []

line = input()
while line != "done":
    # TODO: convert the line to an int and add it to marks
    line = input()

# TODO: if marks is empty, print "No marks entered"
# TODO: otherwise print the report in the format shown in the requirements
`,
    hints: [
      "marks.append(int(line)) adds one mark to the list.",
      "sum(marks) / len(marks) gives the average. max() and min() give the highest and lowest.",
      "Use if, elif, and else to pick the grade from the average.",
    ],
    solution: `marks = []

line = input()
while line != "done":
    marks.append(int(line))
    line = input()

if not marks:
    print("No marks entered")
else:
    average = sum(marks) / len(marks)

    if average >= 80:
        grade = "A"
    elif average >= 70:
        grade = "B"
    elif average >= 60:
        grade = "C"
    else:
        grade = "F"

    print(f"Students: {len(marks)}")
    print(f"Average: {average:.1f}")
    print(f"Highest: {max(marks)}")
    print(f"Lowest: {min(marks)}")
    print(f"Grade: {grade}")
`,
    tests: [
      {
        name: "Four students",
        stdin: "90\n72\n50\n78\ndone",
        expected: "Students: 4\nAverage: 72.5\nHighest: 90\nLowest: 50\nGrade: B",
      },
      {
        name: "No marks",
        stdin: "done",
        expected: "No marks entered",
        hidden: true,
      },
      {
        name: "Top grade",
        stdin: "85\n95\ndone",
        expected: "Students: 2\nAverage: 90.0\nHighest: 95\nLowest: 85\nGrade: A",
        hidden: true,
      },
      {
        name: "Failing average",
        stdin: "40\n55\ndone",
        expected: "Students: 2\nAverage: 47.5\nHighest: 55\nLowest: 40\nGrade: F",
        hidden: true,
      },
    ],
  },
  {
    id: "lab-01-03",
    slug: "lab-student-lookup",
    afterLesson: "error-handling-exception-design",
    title: "Lab: Student Lookup with Error Handling",
    overview: "Look students up by roll number and handle missing and invalid roll numbers cleanly.",
    difficulty: "Intermediate",
    estimatedMinutes: 30,
    language: "python",
    scenario:
      "The office desk needs a quick lookup tool. A clerk types a roll number and sees the student's name. The tool must never crash, even when the roll number does not exist or is typed wrongly.",
    requirements: [
      "Use the students dictionary from the starter code (roll number to name).",
      "find_student(roll_no) returns the name, or raises StudentNotFound when the roll number is missing.",
      "Read one roll number per line until the line is quit. Print Roll <number>: <name> for a student that exists and Roll <number>: not found when it does not.",
      "If the line is not a number, print Invalid roll number: <text> and keep going.",
      "Use finally to count every handled line, and print Lookups: <count> at the end.",
    ],
    starterCode: `# Student Lookup
# Look up students by roll number until the user types quit.

students = {101: "Ali", 102: "Sara", 103: "Hamza"}


class StudentNotFound(Exception):
    pass


def find_student(roll_no):
    # TODO: return the name, or raise StudentNotFound when the roll number is missing
    pass


lookups = 0

# TODO: read roll numbers until "quit", and print a result for each one
# TODO: finish with the number of lookups
`,
    hints: [
      "Check if roll_no in students before reading it, then raise StudentNotFound(roll_no) if it is missing.",
      "int(line) raises ValueError for text such as abc. Catch it with a second except block.",
      "Put lookups += 1 in a finally block so it runs for every line, whatever happens.",
    ],
    solution: `students = {101: "Ali", 102: "Sara", 103: "Hamza"}


class StudentNotFound(Exception):
    pass


def find_student(roll_no):
    if roll_no not in students:
        raise StudentNotFound(roll_no)
    return students[roll_no]


lookups = 0

line = input()
while line != "quit":
    try:
        roll_no = int(line)
        print(f"Roll {roll_no}: {find_student(roll_no)}")
    except StudentNotFound:
        print(f"Roll {roll_no}: not found")
    except ValueError:
        print(f"Invalid roll number: {line}")
    finally:
        lookups += 1
    line = input()

print(f"Lookups: {lookups}")
`,
    tests: [
      {
        name: "Found, missing, invalid",
        stdin: "101\n999\nabc\n103\nquit",
        expected: "Roll 101: Ali\nRoll 999: not found\nInvalid roll number: abc\nRoll 103: Hamza\nLookups: 4",
      },
      {
        name: "Nothing to look up",
        stdin: "quit",
        expected: "Lookups: 0",
        hidden: true,
      },
      {
        name: "Same student twice",
        stdin: "102\n102\nquit",
        expected: "Roll 102: Sara\nRoll 102: Sara\nLookups: 2",
        hidden: true,
      },
    ],
  },
];
