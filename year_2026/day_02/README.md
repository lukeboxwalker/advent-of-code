
<h1>Day 2: Fulminating Farmland 🎄</h1><p>Copyright (c) Eric Wastl</p><a href=https://adventofcode.com/2026/day/2>Link to Day 2</a><h2>Part One 🎁</h2><p>You ride the train to its first stop: a large farm surrounded by fields. The Elves explain that you're not actually here for anything the farm grows; apparently, this farm also collects <b>thunder</b> from passing storms. This explains the surprisingly rumbly crates being loaded onto the train.</p>
<p>In an attempt to distance yourself from the noise, you take a walk and explore some of the farm. After a few minutes, you come across some Elves tinkering with an interesting-looking <b>robot</b>.</p>
<p>From a brief conversation, you learn that the robot's job is to follow a long series of colorful <b>waypoints</b>, automatically watering, fertilizing, and weeding as it travels. The Elves are trying to figure out <b>how far</b> the robot's current program will take it.</p>
<p>The waypoints appear in a repeating pattern of six colors: <b>red</b> (<code>r</code>), <b>orange</b> (<code>o</code>), <b>yellow</b> (<code>y</code>), <b>green</b> (<code>g</code>), <b>blue</b> (<code>b</code>), and <b>violet</b> (<code>v</code>). The robot starts at a <b>red</b> waypoint. So, the first few waypoints look like this:</p>
<pre><code>roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv...</code></pre>
<p>The robot has a <b>program</b> (your puzzle input) which tells it which color of waypoint to go to next. The robot always goes to the very next waypoint of the indicated color. So, if the robot were at a <b>red</b> waypoint, an instruction of <code>o</code> would cause it to travel a distance of <code>1</code> (to the waypoint directly in front of it), while an instruction of <code>r</code> would cause it to travel a distance of <code>6</code> before it found the next <b>red</b> waypoint.</p>
<p>For example, using <code>^</code> to mark the robot's current position, suppose the robot had a program of <code>obbvb</code>:</p>
<pre><code>roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
^ initial robot position

roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
 ^ robot travels distance 1 to next orange waypoint

roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
    ^ robot travels distance 3 to next blue waypoint

roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
          ^ robot travels distance 6 to next blue waypoint

roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
           ^ robot travels distance 1 to next violet waypoint

roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
                ^ robot travels distance 5 to next blue waypoint
</code></pre>
<p>After these instructions, the robot has traveled a total distance of <code><b>16</b></code>.</p>
<p>Here are a few more examples:</p>
<ul>
<li>A robot with program <code>roygbv</code> would travel a total distance of <code><b>11</b></code>.</li>
<li>A robot with program <code>vbgyor</code> would travel a total distance of <code><b>30</b></code>.</li>
<li>A robot with program <span title="For some reason, this turns out to be a very bouncy robot."><code>vvvvvv</code></span> would travel a total distance of <code><b>35</b></code>.</li>
</ul>
<p>However, the robot's actual program is much longer. <b>Starting at a red waypoint, what distance would the program cause the robot to travel?</b></p>

<p>To begin, <a href="2/input" target="_blank">get your puzzle input</a>.</p>
<form method="post" action="2/answer"><input type="hidden" name="level" value="1"/><p>Answer: <input type="text" name="answer" autocomplete="off"/> <input type="submit" value="[Submit]"/></p></form>
<p>You can also <span class="share">[Share<span class="share-content">on
  <a href="https://bsky.app/intent/compose?text=%22Fulminating+Farmland%22+%2D+Day+2+%2D+Advent+of+Code+2026+%23AdventOfCode+https%3A%2F%2Fadventofcode%2Ecom%2F2026%2Fday%2F2" target="_blank">Bluesky</a>
  <a href="https://twitter.com/intent/tweet?text=%22Fulminating+Farmland%22+%2D+Day+2+%2D+Advent+of+Code+2026&amp;url=https%3A%2F%2Fadventofcode%2Ecom%2F2026%2Fday%2F2&amp;related=ericwastl&amp;hashtags=AdventOfCode" target="_blank">Twitter</a>
  <a href="javascript:void(0);" onclick="var ms; try{ms=localStorage.getItem('mastodon.server')}finally{} if(typeof ms!=='string')ms=''; ms=prompt('Mastodon Server?',ms); if(typeof ms==='string' && ms.length){this.href='https://'+ms+'/share?text=%22Fulminating+Farmland%22+%2D+Day+2+%2D+Advent+of+Code+2026+%23AdventOfCode+https%3A%2F%2Fadventofcode%2Ecom%2F2026%2Fday%2F2';try{localStorage.setItem('mastodon.server',ms);}finally{}}else{return false;}" target="_blank">Mastodon</a
></span>]</span> this puzzle.</p>
