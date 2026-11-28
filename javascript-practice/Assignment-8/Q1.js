class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    calculateAverage() {
        let total = this.marks.reduce(function (sum, mark) {
            return sum + mark;
        }, 0);

        let average = total / this.marks.length;
        return average;
    }

    getGrade() {
        let avg = this.calculateAverage();

        if (avg >= 80) {
            return "A";
        } else if (avg >= 60) {
            return "B";
        } else if (avg >= 40) {
            return "C";
        } else {
            return "F";
        }
    }
}

let student1 = new Student("Riya", [85, 90, 78, 91]);
let student2 = new Student("Aman", [65, 70, 58, 67]);
let student3 = new Student("Karan", [35, 40, 32, 33]);

console.log(student1.name + " - Average: " + student1.calculateAverage() + ", Grade: " + student1.getGrade());
console.log(student2.name + " - Average: " + student2.calculateAverage() + ", Grade: " + student2.getGrade());
console.log(student3.name + " - Average: " + student3.calculateAverage() + ", Grade: " + student3.getGrade());