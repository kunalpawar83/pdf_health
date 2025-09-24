const sempleData = require("../data.js");


const findSessionId =  (sId) =>{
    return sempleData.find(assessment => assessment.session_id === sId);
}

module.exports =  {findSessionId};