// GRO online index search (births with mother's maiden name, 1837-1934; deaths 1837-1957 and 1984-2019).
// From the first tree built this way, 16 Nov 2026. Copy this file, edit the Q list, then:
//   osascript gro_run.applescript /full/path/to/copy.js
// Fields: Year (+/- Range 0-2), Surname (mandatory), Gender M/F (mandatory), Forename1, Forename2,
// MothersSurname (births), District (as GRO spells it, e.g. BRISTOL), Quarter M/J/S/D, index EW_Birth or EW_Death.
// Up to 250 results per search. Results come back inside the same page after "Name: Mother's Maiden Surname:".
// Go easy: one search after another, never in parallel.
(function(){
 var Q=[
  {label:'Example: John Smith born 1901',Year:1901,Range:1,Surname:'SMITH',Forename1:'JOHN',Gender:'M'}
 ];
 function enc(o){var p=[];for(var k in o){p.push(encodeURIComponent(k)+'='+encodeURIComponent(o[k]==null?'':o[k]));}return p.join('&');}
 var out=[];
 Q.forEach(function(q){
  var body={index:q.index||'EW_Birth',CurrentPage:1,Year:q.Year,Range:q.Range,Surname:q.Surname||'',SurnameMatches:0,Forename1:q.Forename1||'',ForenameMatches:0,Forename2:q.Forename2||'',Gender:q.Gender||'',MothersSurname:q.MothersSurname||'',MothersSurnameMatches:0,District:q.District||'',Quarter:q.Quarter||'',Volume:'',Page:'',SearchIndexes:'Search'};
  var x=new XMLHttpRequest(); x.open('POST','/gro/content/certificates/indexes_search.asp',false);
  x.setRequestHeader('Content-Type','application/x-www-form-urlencoded'); x.send(enc(body));
  var d=new DOMParser().parseFromString(x.responseText,'text/html');
  var rows=[].slice.call(d.querySelectorAll('table tr')).map(function(tr){return tr.textContent.replace(/\s+/g,' ').trim();});
  var i=rows.findIndex(function(t){return t.indexOf("Name: Mother")===0;});
  var res=i<0?[]:rows.slice(i+1).filter(function(t){return t && t.indexOf('Home >')!==0 && t.indexOf('©')!==0 && t.indexOf('Record(s) Found')<0 && t.indexOf('Logout')<0;});
  out.push({label:q.label,res:res.slice(0,40)});
 });
 return JSON.stringify(out);
})()
