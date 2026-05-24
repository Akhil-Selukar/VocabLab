![VocabLab banner](./assets/banner.png)

<hr>
VöcabLab is a multilingual vocabulary learning platform.

- Add language you want to learn.
- Create personalized word libraries with images, pronunciation recordings and notes.
- Practice through interactive quiz modes.
- Everything runs entirely on your local machine.
- No internet required after setup.
- No cloud sync, no subscriptions.

## Features

- **Multilingual support**
  - Add and manage unlimited languages.
  - Independent word libraries for each language
  - Custom special-character keyboards for language-specific characters.
  - Dedicated quiz sessions for each language.
- **Word library**
  - Store rich vocabulary of unlimited words.
  - With each word add naticeword, image and translation/meaning
  - Optional article support (der / die / das, etc.)
  - Pronunciation recording.
  - Personal learning notes for each word.
- **Quiz mode**
  - **Image quiz**<br>
    - See an image + translation and type the native word.
  - **Translation Quiz**<br>
    - Translate native words into your language.
  - **Match Quiz**<br>
    - Match native words with their translations in a two-column challenge.
  - Quiz length option (choose 10 / 20 / 30 / 50 / or All words per quiz)
  - Review incorrect answers after quizzes.
  - Pronunciation playback during quiz.
  - Take/review notes during quiz.
  - Use language-specific special character keyboard during quiz.

## Tech Stack

- **Frontend** - React 19, TypeScript, Tailwind CSS, Radix UI
- **Backend** - Java 21, Spring Boot 3.3
- **Database** - MongoDB 7

> image/audio storage is on local filesystem

## Prerequisites

Please install all of the below before you start.

| Tool        | Version               | Download                                                                         |
| ----------- | --------------------- | -------------------------------------------------------------------------------- |
| **JDK**     | 21 or later           | [download](https://www.oracle.com/in/java/technologies/downloads/#jdk21-windows) |
| **Maven**   | 3.9 or later          | [download](https://maven.apache.org/download.cgi)                                |
| **MongoDB** | 7.x Community Edition | [download](https://www.mongodb.com/try/download/community)                       |
| **Node.js** | 20 or later           | [download](https://nodejs.org/en/download)                                       |
| **pnpm**    | 9 or later            | `npm install -g pnpm`                                                            |

After installation verify all version using below commands

```
java --version     # should be 21+
mvn --version      # should be 3.9+
mongod --version   # should be 7+
node --version     # should be 20+
pnpm --version     # should be 9+
```

> After installing Maven and JDK, open a fresh terminal window before verifying, PATH variable changes require a new terminal to take effect.

## Running locally on Windows

You need **two terminal windows** open at the same time.

### Step 1 — Start MongoDB

MongoDB must be running before you start the backend.

If you installed it as a Windows service (the default installer option), it starts automatically.<br>
To check/start it manually, open terminal in admin mode and run below command.

```
net start MongoDB
```

### Step 2 — Start backend

Open a terminal and navigate to backend folder in the project.<br>
Run below command in terminal (make sure you are inside backend folder).

```
mvn spring-boot:run
```

The first run will download all Maven dependencies - this might takes couple of minutes for first time. (during first time internet should be connected)

When the backend is ready you will see below message on terminal.

```
Started VocabLabApplication in X.XXX seconds.
```

The backend APIs are now running at `http://localhost:8080/api`.

> On the very first start, a default **German** language is automatically inserted into MongoDB (you can edit or delete it later from the app).

> To change/disable the automatically loaded language, update run() of DataSeeder class in services package.

### Step 3 — Install frontend dependencies (One time process - first run only)

Open another terminal and navigate to roo folde of the project (i.e. vocabLab folder).<br>
Run below command on the terminal.

```
pnpm install
```

If you see an `ERR_PNPM_IGNORED_BUILDS` error, then run below command.

```
pnpm approve-builds
```

Press **a** then **Enter** to approve all.

### Step 4 — Start the frontend

On second terminal only, run below command after installation form step 3 is completed.

```
pnpm --filter @workspace/german-vocab run dev
```

Then open your browser and enter below url.

```
http://localhost:5173
```

> **Both terminals must stay running** while you use the app.

## API Reference

All routes are prefixed with `/api` (Spring Boot context path defined in application.properties).

| Method | Path                     | Description                          |
| ------ | ------------------------ | ------------------------------------ |
| GET    | `/api/languages`         | List all languages                   |
| POST   | `/api/languages`         | Create a new language                |
| PATCH  | `/api/languages/:id`     | Edit a language                      |
| DELETE | `/api/languages/:id`     | Delete language + all it's words     |
| GET    | `/api/words?languageId=` | List words for specific language     |
| POST   | `/api/words`             | Add a word (multipart: image upload) |
| PATCH  | `/api/words/:id`         | Update word notes                    |
| POST   | `/api/words/:id/audio`   | Upload pronunciation audio           |
| DELETE | `/api/words/:id`         | Delete a word                        |
| GET    | `/api/images/:filename`  | Serve uploaded image                 |
| GET    | `/api/audio/:filename`   | Serve recorded audio                 |

## MongoDB configuration

By default the backend connects to

```
mongodb://localhost:27017/vocablab
```

To change this, edit below property from `backend/src/main/resources/application.properties`:

```properties
spring.data.mongodb.uri=mongodb://your-host:27017/vocablab
```

## Uploaded files

Images and audios are stored on disk (not inside MongoDB).

```
backend/uploads/
  images/    ← images (JPEG, PNG, GIF, WebP - up to 10 MB)
  audio/     ← pronunciation recordings (WebM, OGG, WAV - up to 20 MB)
```

These folders are created automatically on first upload.

> To back up your vocabulary, copy `backend/uploads/` and export your MongoDB `vocablab` database.

## Troubleshooting

1. **`mvn` not found**<br>
   Add Maven's `bin/` folder to your system PATH. Restart your terminal after.

2. **`java` not found**<br>
   Add your JDK's `bin/` folder to PATH. Make sure you installed a JDK (not just a JRE).

3. **MongoDB connection refused**<br>
   Ensure MongoDB is running: `net start MongoDB` (Windows service) or start `mongod` manually.

4. **Port 8080 already in use**<br>
   Change the backend port in `backend/src/main/resources/application.properties`:

   ```
    server.port=9090
   ```

   Also update the frontend proxy in `artifacts/german-vocab/vite.config.ts` — find the `"/api"` proxy target and change the port to match.

5. **Images or audio not loading**<br>
   Make sure the backend is running. Both files are served by Spring Boot on local file system.

6. **Microphone doesn't work for recording**<br>
   Browsers require **HTTPS or `localhost`** for microphone access. Running on `http://localhost:5173` is fine - no HTTPS needed on localhost.

7. **Not able to play pronunciation**<br>
   Try unplugging the microphone, sometimes microphone and speacker does not work together (in case of **only microphone** not headphones).

## Contributing

Contributions, bug fixes, and improvements are always welcome.<br>
Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request.

## License

This project is licensed under a Non-Commercial Software License.
Commercial use is prohibited without explicit permission from the author.
