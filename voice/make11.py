# Eleventh pass: the Salawat for both children, four boyish lines for Abu Bakr, and the single words still heard least clearly, said inside a short phrase.
import sys,os,json,glob
_s10=open("voice/make10.py").read(); exec(_s10[:_s10.index("BOTH=")])
BOTH={"salli":"اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ!","saw":"صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ!"}
T10={"abubakr":{**BOTH,"strong":"أَنَا قَوِيٌّ!","ready":"أَنَا جَاهِزٌ!","hero":"لَا أَخَافُ إِلَّا اللَّهَ!","five":"هَاتِ كَفَّكَ!","num_4":"الرَّقْمُ خَمْسَةٌ.","opp_2a":"هُوَ حَارٌّ.","food_w1":"هَذَا خُبْزٌ."},
 "amaya":{**BOTH,"ready":"أَنَا مُسْتَعِدَّةٌ!","garden_w1":"هَذِهِ زَهْرَةٌ.","garden_w5":"هَذِهِ نَجْمَةٌ.","num_3":"الرَّقْمُ أَرْبَعَةٌ.","masjid_w4":"هَذِهِ كَعْبَةٌ.","opp_2a":"هُوَ حَارٌّ.","salam_w2":"هَذِهِ عَيْنٌ.","masjid_w5":"هَذَا نُورٌ.","home_w6":"هَذَا مِصْبَاحٌ.","market_w5":"هَذَا خَاتَمٌ.","opp_3b":"هُوَ بَطِيءٌ.","school_w3":"هَذِهِ مَدْرَسَةٌ.","salam_w0f":"هِيَ صَدِيقَةٌ.","masjid_w6":"هَذَا حِذَاءٌ.","masjid_w7":"هَذَا سُلَّمٌ."}}
SIB={}
_r=_s10[_s10.index("A=[(k,i) for k in T10"):].replace("rep10_","rep12_"); exec(_r)
