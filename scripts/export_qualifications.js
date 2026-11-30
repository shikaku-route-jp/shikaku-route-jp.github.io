// Read the same data used in the browser, without initialising the UI.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const context=vm.createContext({window:{},document:{getElementById(){return null;}}});
for(const name of ['exam-dates.js','qualification-sources.js','qualification-pages.js','study-catalog.js','app.js'])vm.runInContext(fs.readFileSync(path.join(root,'assets',name),'utf8'),context);
const diagnosis=context.window.QualificationDiagnosis;
if(!diagnosis||!Array.isArray(diagnosis.qualifications)||typeof diagnosis.directoryMarkup!=="function")throw new Error("Current diagnosis API is unavailable; check assets/app.js before generating pages.");
const names=diagnosis.qualifications.map(item=>item.name);
if(names.length!==100||new Set(names).size!==names.length)throw new Error(`Expected 100 unique qualifications; found ${names.length}.`);
const directoryHTML=diagnosis.directoryMarkup(diagnosis.qualifications);
const cardCount=(directoryHTML.match(/class="qualification-card"/g)||[]).length;
if(cardCount!==names.length)throw new Error(`Generated directory mismatch: ${cardCount} cards for ${names.length} qualifications.`);
process.stdout.write(JSON.stringify({qualifications:diagnosis.qualifications,schedules:context.window.EXAM_SCHEDULES,sources:context.window.QUALIFICATION_SOURCES,studyCourses:context.window.QualificationStudyCatalog,directoryHTML}));
