## Description
This is a simple project for flashcard using nest.js

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev
```
1. By default this application will run on port 3000
2. To run the application on other port add PORT={your port number} in .env file.

### How to test the api

## To add a flashcard call the below api in postman.

http://localhost:3000/flashcard

body {
    student_id: 'stu001',
    question: 'What is photosynthesis?',
    answer: 'A process used by plant to convert light into energy.',
},

## To get the flashcard call the below api in postman

http://localhost:3000/get-subject?student_id={id}&limit={limit}

### Note
{id} should be replced with proper student id
{limit} should be replaced with desired number.

### We can also populate some smaple data to do so you can use the below api.

http://localhost:3000/populate

### AI model

To get the subject of the question an ai model is used from groq-sdk.