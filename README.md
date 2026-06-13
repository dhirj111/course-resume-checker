1 download repo
2 open two terminals
3 type 'cd/backend' in one terminal hit enter
4 type 'npm install' hit enter
5 type 'node server.js' hit enter
6 click on another terminal type 'cd/frontend'
7 type 'npm install' hit enter
8 type 'npm run dev' hit enter

now open http://localhost:3000/ on browser


Scoring Logic

The resume checker uses simple text matching:

1.Job Title Match (50 points) If the resume contains the job title
2.Keyword Matching (10 points each)
   - experience
   - skills
   - project
3Maximum Score: 100 points

