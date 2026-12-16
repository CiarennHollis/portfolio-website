Portfolio case studies

## CB
Challenge 
The biggest challenge with CrocBash was diagnosing what was causing project builds to crash. The errors were hard to track since the crashes only happened when running builds as standalone software and not when running the project in the Unity editor. Having been brought onto the project mid-development, I needed to familiarize myself with the code base and see how the game’s various systems were working together alongside troubleshooting the error. 

(new)
###  Resolving Build Crashes
I was brought onto the project mid-development to resolve issues project builds had that caused the game to crash. These issues not presenting in the Unity Editor made them difficult to pinpoint. After some trial and error, scouring Liminal VR’s documentation on their API, and consulting peers who had previously worked with it, I was able to figure out that the problem laid with the project’s reliance on Unity’s Scene Management and Tag Management systems. 

Successes
* play testing often

Takeaways
* 
 

##  WR
#### Challenges
A big challenge with this project was communication between team members. For a few of the team members, this was their first time working in a larger team environment and using agile workflows. Some sprints went incredibly well with everyone delivering on their responsibities while other sprints we barely made it to the milestone point. 
  
As the lead developer and programmer, this project also put my interpersonal skills to the test: checking in on team members, seeing if there's any support they needed when deadlines weren't being met, and helping them put a plan together to .

#### Successes  
This project very much put the input buffer system I wrote for Burnout Buster to the test. Could this system indeed be unhooked from its original game engine and plugged into another like it was designed to?  
  
It short, it could! The base input buffer system did need some adjustment, mainly the Chord Analyzer object needed to be tweaked in order to fit into Unity's Update() cycle. Some other bits had to be tweaked to better fit Unity's GameObject datatype, but the architechture of the buffer itself didn't need to be rewritten. I was also able to make some of the buffer system's values visible to the editor, allowing the designer on the project to make edits and asjustments to the buffer without necessarily having to go into the codebase.

#### Takeaways
* 

