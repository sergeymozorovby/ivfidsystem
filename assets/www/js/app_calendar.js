// prep some variables


var calendarId=0; // for android
var successList = function(message) { console.log("Success: " + JSON.stringify(message));
//var jsonData = JSON.parse(message);
var jsonData = message;
console.log("json calendars length: " + jsonData.length)
//[{"id":"4","name":"Local Calendar"},{"id":"5","name":"Gebex"}]"
for (var i = 0; i < jsonData.length; i++) {
    var cal = jsonData[i];
    console.log("found cal:"+cal.id+",name:"+cal.name);
	if (cal.name=="TupBebex") {
		console.log("found cal TupBebex: " + cal.id)

		calendarId=cal.id;
	}
}

 };
var errorList = function(message) { console.log("Error: " + message); };
	
var successC = function(message) { console.log("SuccessC: " + JSON.stringify(message));	window.plugins.calendar.listCalendars(successList,errorList); };
var errorC = function(message) { console.log("ErrorC: " + message);window.plugins.calendar.listCalendars(successList,errorList); };



function getCalOptions() {
    var mycalendarName="TupBebex";
    var createCalOptions = window.plugins.calendar.getCreateCalendarOptions();
    createCalOptions.calendarName = mycalendarName;
    createCalOptions.firstReminderMinutes = 5; // default is 60, pass in null for no reminder (alarm)
    createCalOptions.secondReminderMinutes = -1;
	
	//createCalOptions.firstReminderMinutes = -1; // default is 60, pass in null for no reminder (alarm)
    //createCalOptions.secondReminderMinutes = -1;
    
	//createCalOptions.calendarColor = "#FF0000"; // an optional hex color (with the # char), default is null, so the OS picks a color
	//for tupbbebex
	createCalOptions.calendarColor = "#5C9ACC"; 
	
	createCalOptions.calendarId = calendarId;
	
    return createCalOptions;
}

function cal_create() {
    var successD = function(message) { console.log("SuccessD: " + JSON.stringify(message)); 
        // create a calendar
        debugLog('>>>>>-------------- calendar gebex creating  ---------------- ');
        window.plugins.calendar.createCalendar(getCalOptions() ,successC,errorC);
        debugLog('>>>>>-------------- calendar gebex created  ---------------- ');
    };
    var errorD = function(message) { console.log("ErrorD: " + message); 
        // create a calendar
        debugLog('>>>>>-------------- calendar gebex creating 2  ---------------- ');
        window.plugins.calendar.createCalendar(getCalOptions() ,successC,errorC);
        debugLog('>>>>>-------------- calendar gebex created 2  ---------------- ');
    };

    // first delete a calendar
    var calendarName=getCalOptions().calendarName;
    console.log("Deleteing calendar first: " +calendarName);
    window.plugins.calendar.deleteCalendar(calendarName,successD,errorD);
    
	
    
}

function cal_event_test() {
    var startDate = new Date(2016,9,31,10,30,0,0,0); // beware: month 0 = january, 11 = december
    var endDate = new Date(2016,9,31,10,35,0,0,0);
    cal_event(startDate,endDate,"Şu ilaç bu ilaç vs.. vs... ");
}

function cal_event(myStart,myEnd,myNote,addTitle="") {
    
    //event ekleme
    var startDate = myStart; // beware: month 0 = january, 11 = december
    var endDate = myEnd;
    debugLog('>>>>>-------------- calendar event start:'+startDate+";end:"+endDate);

    var title = "Gebex - İlaç:"+addTitle;
    var eventLocation = "";
    var notes = myNote;
    
    var successE = function(message) { console.log("SuccessE: " + JSON.stringify(message)); };
    var errorE = function(message) { console.log("ErrorE: " + message); };    
    
    var successDE = function(message) { console.log("SuccessDE: " + JSON.stringify(message)); 
        window.plugins.calendar.createEventWithOptions(title,eventLocation,notes,startDate,endDate,getCalOptions() ,successE,errorE);
        debugLog('>>>>>-------------- calendar event created  ---------------- ');
    };
    var errorDE = function(message) { console.log("ErrorDE: " + message); 
        window.plugins.calendar.createEventWithOptions(title,eventLocation,notes,startDate,endDate,getCalOptions() ,successE,errorE);
        debugLog('>>>>>-------------- calendar event created 2 ---------------- ');
    };
    
    // delete an event (you can pass nulls for irrelevant parameters, note that on Android `notes` is ignored). The dates are mandatory and represent a date range to delete events in.
    // note that on iOS there is a bug where the timespan must not be larger than 4 years, see issue 102 for details.. call this method multiple times if need be
    // since 4.3.0 you can match events starting with a prefix title, so if your event title is 'My app - cool event' then 'My app -' will match.
    //window.plugins.calendar.deleteEvent(title,null,null,startDate,endDate,successDE,errorDE);
    
    window.plugins.calendar.createEventWithOptions(title,eventLocation,notes,startDate,endDate,getCalOptions() ,successE,errorE);
	//window.plugins.calendar.createEventInteractively(title,eventLocation,notes,startDate,endDate,successE,errorE);
    debugLog('>>>>>-------------- calendar event created 00  ---------------- ');
    

    

}

function calendar_tests() {
    debugLog('>>>>>-------------- calendar_tests  ---------------- ');
    
    cal_create();
    //cal_event();
        // delete a calendar
   
    //window.plugins.calendar.deleteCalendar(calendarName,successD,errorD);  // 
    
    //debugLog('>>>>>-------------- calendar gebex deleted  ---------------- ');
    
        
    // create a calendar (iOS only for now)
    //window.plugins.calendar.createCalendar(calendarName,success,error);
    // if you want to create a calendar with a specific color, pass in a JS object like this:
    
 
    

            
    /*
     // create an event silently (on Android < 4 an interactive dialog is shown)
     window.plugins.calendar.createEvent(title,eventLocation,notes,startDate,endDate,success,error);
     
     // create an event silently (on Android < 4 an interactive dialog is shown which doesn't use this options) with options:
     var calOptions = window.plugins.calendar.getCalendarOptions(); // grab the defaults
     calOptions.firstReminderMinutes = 120; // default is 60, pass in null for no reminder (alarm)
     calOptions.secondReminderMinutes = 5;
     
     // Added these options in version 4.2.4:
     calOptions.recurrence = "monthly"; // supported are: daily, weekly, monthly, yearly
     calOptions.recurrenceEndDate = new Date(2016,10,1,0,0,0,0,0); // leave null to add events into infinity and beyond
     calOptions.calendarName = "MyCreatedCalendar"; // iOS only
     calOptions.calendarId = 1; // Android only, use id obtained from listCalendars() call which is described below. This will be ignored on iOS in favor of calendarName and vice versa. Default: 1.
     
     // This is new since 4.2.7:
     calOptions.recurrenceInterval = 2; // once every 2 months in this case, default: 1
     
     // And the URL can be passed since 4.3.2 (will be appended to the notes on Android as there doesn't seem to be a sep field)
     calOptions.url = "https://www.google.com";
     
     // on iOS the success handler receives the event ID (since 4.3.6)
     window.plugins.calendar.createEventWithOptions(title,eventLocation,notes,startDate,endDate,calOptions,success,error);
     */
    
}



