// Group 1
        console.group("Group 1");
        console.log("Message One");
        console.log("Message Two");
        
        // Child Group inside Group 1
        console.group("Child Group");
        console.log("Message One");
        console.log("Message Two");
        
        // Grand Child Group inside Child Group
        console.group("Grand Child Group");
        console.log("Message One");
        console.log("Message Two");
        console.groupEnd(); // End Grand Child Group
        
        console.groupEnd(); // End Child Group
        console.groupEnd(); // End Group 1
        
        // Group 2
        console.group("Group 2");
        console.log("Message One");
        console.log("Message Two");
        console.groupEnd(); // End Group 2
