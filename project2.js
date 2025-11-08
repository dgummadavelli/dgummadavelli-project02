"use strict";
/*    JavaScript 7th Edition
      Project 2
      Author: Dinesh Kumar Gummadavelli
      Date:   11/07/2025

      Filename: project2.js
*/

(function () {
    function trim(s) {
      return String(s || "").replace(/^\s+|\s+$/g, "");
    }
  
    function ready(fn) {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", fn);
      } else {
        fn();
      }
    }
  
    ready(function () {
      var productEl = document.getElementById("product");
      var priceEl   = document.getElementById("price");
      var addBtn    = document.getElementById("add-button");
      var searchEl  = document.getElementById("search-text");
      var searchBtn = document.getElementById("search-button");
      var tbody     = document.querySelector("table tbody");

      // Create a form for structure
      var form = document.createElement("form");
      var inputGroup = productEl.parentNode.parentNode; // The div containing inputs
      inputGroup.insertBefore(form, inputGroup.firstChild);
      form.appendChild(productEl.parentNode); // Move product input group
      form.appendChild(priceEl.parentNode); // Move price input group
      form.appendChild(addBtn.parentNode); // Move add button group

      // Change add button to submit
      addBtn.type = "submit";

      // Create a small status box for search messages
      var statusBox = document.createElement("div");
      statusBox.id = "status-box";
      statusBox.className = "m-3 w-75";
      document.body.insertBefore(statusBox, document.body.firstChild.nextSibling);

      // 2) Trim names on blur
      productEl.addEventListener("blur", function () {
        productEl.value = trim(productEl.value);
      });

      // 3) Handle form submit for validation and adding
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = trim(productEl.value);
        var priceNum = parseFloat(priceEl.value);
        if (name.length < 2 || isNaN(priceNum) || priceNum <= 0) {
          alert("At least 2 characters of product required \n price must be > 0");
          return;
        }
        name = name.toLowerCase();
        var priceText = priceNum.toFixed(2);

        addRow(name, priceText);

        // reset inputs
        productEl.value = "";
        priceEl.value = "";
        productEl.focus();
      });
  
      function makeCell(text) {
        var td = document.createElement("td");
        td.textContent = text;
        return td;
      }
  
      function addRow(name, priceText) {
        var tr = document.createElement("tr");
        tr.appendChild(makeCell(name));
        tr.appendChild(makeCell(priceText));
  
        var tdAction = document.createElement("td");
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-sm btn-danger";
        btn.textContent = "Remove";
        // 5) Remove products
        btn.addEventListener("click", function () {
          tr.parentNode.removeChild(tr);
        });
        tdAction.appendChild(btn);
        tr.appendChild(tdAction);
  
        tbody.appendChild(tr);
      }
  
  
      function clearHighlights() {
        var rows = tbody.getElementsByTagName("tr");
        var i;
        for (i = 0; i < rows.length; i++) {
          rows[i].classList.remove("table-warning");
        }
      }
  
      function setStatus(msg, ok) {
        statusBox.textContent = msg;
        statusBox.className = ok
          ? "alert alert-success m-3 w-75"
          : "alert alert-danger m-3 w-75";
      }
  
      // 4) Search success results and failed results
      searchBtn.addEventListener("click", function () {
        var q = trim(searchEl.value).toLowerCase();

        if (q === "") {
          alert("Enter text to search.");
          return;
        }

        var rows = tbody.getElementsByTagName("tr");
        var found = 0;
        var matches = [];
        var i;
        for (i = 0; i < rows.length; i++) {
          var cells = rows[i].getElementsByTagName("td");
          if (cells.length >= 2) {
            var nameCell  = String(cells[0].textContent || "").toLowerCase();
            var priceCell = String(cells[1].textContent || "").toLowerCase();
            if (nameCell.indexOf(q) !== -1 || priceCell.indexOf(q) !== -1) {
              found++;
              matches.push({product: cells[0].textContent, price: cells[1].textContent});
            }
          }
        }

        if (found > 0) {
          var matchStr = matches.map(function(m) { return "Found => {product: '" + m.product + "', price: '" + m.price + "'}"; }).join("\n");
          alert(matchStr);
        } else {
          alert(q + " not found in product or price!");
        }
      });
    });
  })();
  