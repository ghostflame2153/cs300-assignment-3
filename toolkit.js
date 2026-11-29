// Assignment 3: JavaScript Data Toolkit
//
// Write and export your seven functions in this file. You may use these names:
//
//   validateRecord(record)            returns useful error information for one record
//   normalizeRecord(record)           returns a cleaned copy; never changes the original record
//   filterRecords(records, condition) returns the records that match a condition you pass in
//   searchRecords(records, query)     matches 2+ properties, ignoring capitalization
//   sortRecords(records, property)    returns a new sorted array; never changes the original array
//   summarizeRecords(records)         returns a summary, such as a count, total, or average
//   buildReport(records, query)       combines at least two of the functions above
//
// Above each function, write a short comment: what it takes, what it returns,
// and whether it changes its input. Decide your tie rule for equal values
// and the shape of your validation errors before you write the code.


//validateRecords takes the information about the books and checks if its an object, whether it has a title or author that is a string, or minutes that is a number.
// it then checks all of these, returns with the errors if there is any. 

export function validateRecord(record) {
    const errors = [];
        if (!record || typeof record !=="object") {
            return { isValid: false, errors: ["Not an object"] };
        }
        if (typeof record.title !== "string") {
            errors.push("Error with Title"); 
        }
        if (typeof record.creator !== "string") {
            errors.push("Error with creator");
        } 
        if (typeof record.minutes !== "number") {
            errors.push("Error with Minutes");
        }
        if (!record.id && record.id !==0) {
            errors.push("No id")
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }
// Trims and normalizes the record and then returns
// a copy with the normalized values
export function normalizeRecord(record) {
  return {
    ...record,
    title: typeof record.title === "string" ? record.title.trim() : "",
    creator: typeof record.creator === "string" ? record.creator.trim() : "",
    genre: typeof record.genre === "string" ? record.genre.trim().toLowerCase() : "unknown",
    minutes: Number(record.minutes) || 0,
    rating: Number(record.rating) || 0,
    read: Boolean(record.read)
  }; 
}

//uses condition to filter and produce a sorted output array.

export function filterRecords(records, condition) {
    return records.filter(condition)
}

//searches for title, author, or genre

export function searchRecords(records, query){
    const cleanQuery = String (query ?? "").trim().toLowerCase();
    if(!cleanQuery) return [...records];

    return records.filter((record) =>{
        const titleSearch = String(record.title ?? "").toLowerCase().includes(cleanQuery);
        const creatorSearch = String(record.creator ?? "").toLowerCase().includes(cleanQuery);
        const genreSearch = String(record.genre ?? "").toLowerCase().includes(cleanQuery);
        const descriptionSearch = String(record.description ?? "").toLowerCase().includes(cleanQuery);
        return titleSearch || creatorSearch || genreSearch || descriptionSearch; 
    });
    
}


//searches records and property (string) to sort by
//sorts ascending, that sorts by id if equal. 
export function sortRecords(records, property) {
    return [...records].sort((a,b) => {
        const valA = a[property];
        const valB = b[property];

        if (valA < valB) return -1;
        if (valA > valB) return 1;

        return a.id - b.id;
    });
}


//if array is empty, returns 0 in all
//then creates an array checking averageMinutes, how many categories (or if there isnt one), how many books, and the total time for all them. 
export function summarizeRecords(records) {
    if (records.length === 0) {
        return {count: 0, totalMinutes: 0, averageMinutes: 0, byCategory:{} };
    }
    const totalMinutes = records.reduce((sum, r) => sum + r.minutes, 0);
    const averageMinutes = Number((totalMinutes / records.length).toFixed(2));

    const byCategory = records.reduce((acc, r) => {
    const cat = r.category ?? "Uncategorized";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});

  return {
    count: records.length,
    totalMinutes,
    averageMinutes,
    byCategory
  };
}
//normalizes and summarizes 
//Does use the previous normalizeRecord 
export function buildReport(records) {
    if (records.length === 0) {
        return {count: 0, readCount: 0, totalMinutes: 0, averageRating: 0 };
    }
   const normalized = records.map(normalizeRecord);
   const readCount = normalized.filter((r) => r.read).length;
   const totalMinutes = normalized.reduce((sum, r) => sum + r.minutes, 0);
   const totalRating = normalized.reduce((sum, r) => sum+r.rating, 0);

   return {
    count: normalized.length,
    readCount,
    totalMinutes,
    averageRating: Number((totalRating / normalized.length).toFixed(2))
   }

}