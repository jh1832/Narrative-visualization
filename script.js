let currentScene = 1;
let zombieData;
let newJersey;
let california;
let topFive;

const scenes = {
    1: {
        title: "Scene 1 of 3",
        description: "Population Density Drives Local Spread"
        
    },

    2: {
        title: "Scene 2 of 3",
        description: "Air Traffic Enables Long-Distance Spread"
    },

    3: {
        title: "Scene 3 of 3",
        description: "Combined Zombie Vulnerability"
    }
};

function updateSceneText() {
    d3.select("#scene-title")
        .text(scenes[currentScene].title);

    d3.select("#scene-description")
        .text(scenes[currentScene].description)
        .style("font-size", "30px")
        .style("font-weight", "bold")
        .style("color", "#2F4F4F");
}

function updateButtons() {
    d3.select("#previous")
        .property("disabled", currentScene === 1);

    d3.select("#next")
        .property("disabled", currentScene === 3);
}

function drawScene() {
    svg.selectAll("*").remove();

    if (currentScene === 1) {

        drawScatterPlot();
    
        svg.append("circle")
            .attr("cx", xScale(+newJersey.Density))
            .attr("cy", yScale(+newJersey.AirTraffic))
            .attr("r", sizeScale(+newJersey.Population) + 6)
            .attr("fill", "none")
            .attr("stroke", "black")
            .attr("stroke-width", 3);
    
        svg.append("line")
            .attr("x1", xScale(+newJersey.Density) - 10)
            .attr("y1", yScale(+newJersey.AirTraffic) - 10)
            .attr("x2", xScale(+newJersey.Density) - 120)
            .attr("y2", yScale(+newJersey.AirTraffic) - 37)
            .attr("stroke", "black")
            .attr("stroke-width", 2);
    
        svg.append("text")
            .attr("x", xScale(+newJersey.Density) - 310)
            .attr("y", yScale(+newJersey.AirTraffic) - 80)
            .attr("font-size", "15px")
            .attr("font-family", "Cinzel")
            .attr("font-weight", "bold")
            .attr("font-weight", "600")
            .attr("fill", "#7a1f1f")
            .text("New Jersey");
        
        svg.append("text")
            .attr("x", xScale(+newJersey.Density) - 310)
            .attr("y", yScale(+newJersey.AirTraffic) - 60)
            .attr("font-size", "11px")
            .text("Most Densely Populated State:");
        
        svg.append("text")
            .attr("x", xScale(+newJersey.Density) - 310)
            .attr("y", yScale(+newJersey.AirTraffic) - 42)
            .attr("font-size", "11px")
            .text("Dense populations accelerate local zombie spread.");
    
     
    }
    
    else if (currentScene === 2) {
    
        drawScatterPlot();

    svg.append("circle")
        .attr("cx", xScale(+california.Density))
        .attr("cy", yScale(+california.AirTraffic))
        .attr("r", sizeScale(+california.Population) + 6)
        .attr("fill", "none")
        .attr("stroke", "black")
        .attr("stroke-width", 3);

    svg.append("line")
        .attr("x1", xScale(+california.Density) + 10)
        .attr("y1", yScale(+california.AirTraffic) + 10)
        .attr("x2", xScale(+california.Density) + 130)
        .attr("y2", yScale(+california.AirTraffic) + 70)
        .attr("stroke", "black")
        .attr("stroke-width", 2);

    svg.append("text")
        .attr("x", xScale(+california.Density) + 140)
        .attr("y", yScale(+california.AirTraffic) + 65)
        .attr("font-size", "15px")
        .attr("font-family", "Cinzel")
        .attr("font-weight", "bold")
        .attr("font-weight", "600")
        .attr("fill", "#7a1f1f")
        .text("California");


    svg.append("text")
        .attr("x", xScale(+california.Density) + 140)
        .attr("y", yScale(+california.AirTraffic) + 85)
        .attr("font-size", "11px")
        .text("Highest air traffic volume:");
    
    svg.append("text")
        .attr("x", xScale(+california.Density) + 140)
        .attr("y", yScale(+california.AirTraffic) + 102)
        .attr("font-size", "11px")
        
        .text("Heavy air traffic enables rapid interstate spread.");

   
    
    }
    
    else if (currentScene === 3) {

        drawScatterPlot();
    
        svg.selectAll("circle.highlight")
            .data(topFive)
            .enter()
            .append("circle")
            .attr("class", "highlight")
            .attr("cx", d => xScale(+d.Density))
            .attr("cy", d => yScale(+d.AirTraffic))
            .attr("r", d => sizeScale(+d.Population) + 6)
            .attr("fill", "none")
            .attr("stroke", "black")
            .attr("stroke-width", 3)
            .attr("pointer-events", "none");
    
        svg.append("text")
            .attr("x", 560)
            .attr("y", 70)
            .attr("font-family", "Cinzel")
            .attr("font-weight", "bold")
            .attr("font-size", "18px")
            .attr("font-weight", "600")
            .attr("fill", "#7a1f1f")
            .text("Top 5 Most Vulnerable States");
    
            svg.append("text")
            .attr("x", 560)
            .attr("y", 95)
            .attr("font-size", "12px")
            .text("High population density accelerates local spread,");
        
        svg.append("text")
            .attr("x", 560)
            .attr("y", 112)
            .attr("font-size", "12px")
            .text("while heavy air traffic carries the outbreak nationwide.");

        topFive.forEach((d, i) => {

             svg.append("text")
                .attr("x", 560)
                .attr("y", 145 + (i * 20))
                .attr("font-size", "12px")
                .text((i + 1) + ". " + d.State+
                " ("+d.RiskScore.toFixed(2)+")"
);
            
            });
    
    
    
    }
}

function drawScatterPlot() {
    svg.selectAll("circle.state-point")
        .data(zombieData)
        .enter()
        .append("circle")
        .attr("class", "state-point")
        .attr("cx", d => xScale(+d.Density))
        .attr("cy", d => yScale(+d.AirTraffic))
        .attr("r", d => sizeScale(+d.Population))
        .attr("fill", "darkred")
        .attr("opacity", 0.7)
        .on("mouseover", function(event, d) {

    tooltip
        .style("visibility", "visible")
        .html(
            "<strong>" + d.State + "</strong><br>" +
            "Population: " + (+d.Population / 1000000).toFixed(1) + " M<br>" +
            "Density: " + (+d.Density).toFixed(1) + " people/sq mi<br>" +
            "Air Traffic: " + (+d.AirTraffic / 1000000).toFixed(1) + " M passengers<br>" +
            "Risk Score: " + d.RiskScore.toFixed(2)
        );

})

.on("mousemove", function(event) {

    tooltip
        .style("top", (event.pageY + 10) + "px")
        .style("left", (event.pageX + 10) + "px");

})

.on("mouseout", function() {

    tooltip.style("visibility", "hidden");

});

    svg.append("g")
        .attr("transform", `translate(0, ${height - 50})`)
        .call(d3.axisBottom(xScale)
        .tickFormat(d3.format(".0f"))
    );

    svg.append("g")
        .attr("transform", `translate(${marginLeft}, 0)`)
        .call(
            d3.axisLeft(yScale)
                .tickFormat(d3.format(".3s"))
        );

    svg.append("text")
        .attr("x", width / 2)
        .attr("y", height - 10)
        .attr("text-anchor", "middle")
        .text("Population Density (people/sq mi)");

    svg.append("text")
        .attr("transform", "rotate(-90)")
        .attr("x", -height / 2)
        .attr("y", 30)
        .attr("text-anchor", "middle")
        .text("Air Traffic (passengers)");
}

const width = 900;
const height = 500;
const marginLeft = 90;


const svg = d3.select("#chart")
    .append("svg")
    .attr("width", width)
    .attr("height", height);

const tooltip = d3.select("#tooltip");

const xScale = d3.scaleLinear()
    .range([marginLeft, width - 50]);

const yScale = d3.scaleLinear()
    .range([height - 50, 50]);
    
const sizeScale = d3.scaleSqrt()
    .range([4, 25]);

d3.csv("zombie_state_data.csv").then(function(data) {
    zombieData = data;
    xScale.domain(d3.extent(data, d => +d.Density));
    yScale.domain(d3.extent(data, d => +d.AirTraffic));
    sizeScale.domain(
        d3.extent(data, d => +d.Population)
    );

    newJersey = data.find(d => d.State === "New Jersey");
    california = data.find(d => d.State === "California");

    const maxDensity = d3.max(data, d => +d.Density);
    const maxTraffic = d3.max(data, d => +d.AirTraffic);
    
    data.forEach(d => {

        d.RiskScore =
            (+d.Density / maxDensity) +
            (+d.AirTraffic / maxTraffic);

});

    topFive = [...data]
        .sort((a, b) => b.RiskScore - a.RiskScore)
        .slice(0, 5);

    updateSceneText();
    updateButtons();
    drawScene();
        
    }); 

d3.select("#next")
    .on("click", function() {

        if (currentScene < 3) {
            currentScene++;
        }

        updateSceneText();
        updateButtons();
        drawScene();

   
    });

    d3.select("#previous")
    .on("click", function() {

        if (currentScene > 1) {
            currentScene--;
        }

        updateSceneText();
        updateButtons();
        drawScene();


    });