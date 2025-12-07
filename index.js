const path = require('path')
const myPath = 'D:/assignment 2/index.js'
const from = 'D:/assignment 2'
const to = './index.js'
const { EventEmitter } = require('events')
const events = new EventEmitter()
const fs = require('fs')
const os = require('os')
const platform = os.platform();
// This Only To Make Matters Easier Not Answering Any Question and Those Variables Im Going To Pass them Inside The Functions
console.log("----------------------------------------------------------------------");

function pathAndDirectory() {
   console.log("File : ", __filename);
   console.log("Directory : ", __dirname);
}
pathAndDirectory()


console.log("----------------------------------------------------------------------");


function baseName(PATH) {
   return path.basename(PATH)
}
console.log(baseName(myPath));


console.log("----------------------------------------------------------------------");

function Ext(PATH) {
   return path.extname(PATH)
}
console.log(Ext(myPath));


console.log("----------------------------------------------------------------------");


function prasesAndReturn(PATH) {
   const prases = path.parse(PATH)
   const { name, ext } = prases
   return console.log("Name : ", name, " Ext : ", ext);
}
prasesAndReturn(myPath)



console.log("----------------------------------------------------------------------");


function absolute(PATH) {
   return path.isAbsolute(PATH)
}
console.log(absolute(myPath));


console.log("----------------------------------------------------------------------");


function Joining(one, two, three) {
   return path.join(one, two, three)
}
console.log(Joining("adam", "sameh", "index.js"));


console.log("----------------------------------------------------------------------");

function relativeToAbsolute(PATH) {
   if (path.isAbsolute(PATH)) {
      return console.log("Path Is Already Absolute");
   } else {
      return console.log(path.resolve(PATH));
   }
}
relativeToAbsolute(to)



console.log("----------------------------------------------------------------------");


function Complete(PATH1, PATH2) {
   return path.join(PATH1, PATH2)
}
console.log(Complete(from, to))


console.log("----------------------------------------------------------------------");
function deleting(PATH,) {
   fs.unlink(PATH, (err) => {
      if (err) {
         return console.log(err);
      } else {
         return console.log("deleted successfully");
      }
   })
}
deleting("./delete.txt")
console.log("----------------------------------------------------------------------");

function create(PATH) {
   fs.mkdirSync(PATH, { recursive: true })
   console.log("created successfully");

}
create("./AHMED.txt")

console.log("----------------------------------------------------------------------");

events.on("Start", (msg) => {
   console.log(msg);
})

events.emit("Start", "Welcom To New World")


console.log("----------------------------------------------------------------------");


function log(obj) {
   let { name } = obj
   return console.log("user loged in : ", name);
}

events.on("login", log)

events.emit("login", {
   name: "ahmed",
   email: "ahmed@gmail.com",
   pass: "123456"
})


console.log("----------------------------------------------------------------------");

const data = fs.readFileSync("./notes.txt", { encoding: "utf8" })
console.log("the file contex => ", data);

console.log("----------------------------------------------------------------------");

let words = "the added words"
fs.writeFile("./write.txt", words, "utf8", (err) => {
   if (err) {
      console.error("error writing file ", err)
      return
   }
   console.log("added successfully");

})
console.log("this will come in the end of the file so expect it down")


console.log("----------------------------------------------------------------------");

function existance(PATH) {
   if (fs.existsSync(PATH)) {
      return true;
   } else {
      return false
   }
}
console.log(existance(myPath));



console.log("----------------------------------------------------------------------");

console.log(`CPU arc : ${os.arch()}`);
console.log(`Platform : ${platform}`);


console.log("----------------------------------------------------------------------");


//              Bonus

var findKthPositive = function(arr, k) {
    
    let missingCount = 0;
    let prev = 0;

    for (let num of arr) {
        let gap = num - prev - 1;
        if (missingCount + gap >= k) {
            return prev + (k - missingCount);
        }
        missingCount += gap;
        prev = num;
    }
    return arr[arr.length - 1] + (k - missingCount);


};






