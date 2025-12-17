import { useState } from 'react'
import './App.css'
import { useIframeMessages } from './hooks/useIframeMessages'

function App() {
  const [selectedValue, setSelectedValue] = useState('')

  // Use custom hook to handle iframe messages
  const { dropdownData } = useIframeMessages()

  // Extract dropdown options from received data
  const dropdownOptions = dropdownData && Array.isArray(dropdownData)
    ? dropdownData.map(item => ({
        id: item.id,
        name: item.name
      }))
    : []

  const handleDropdownSubmit = () => {
    if (selectedValue) {
      // Send the id to parent window using postMessage
      window.parent.postMessage(selectedValue, "*")
      console.log("Dropdown selection submitted with id:", selectedValue)
    } else {
      alert("Please select an option before submitting");
    }
  }


  return (
    <>
      <div>
        {/* Dropdown Selection Component */}
        <div className="dropdown-section">
          <div className="dropdown-container">
            <label htmlFor="main-dropdown" className="dropdown-label">
              Select an option:
            </label>
            <select
              id="main-dropdown"
              value={selectedValue}
              onChange={(e) => setSelectedValue(e.target.value)}
              className="dropdown-select"
            >
              <option value="">-- Please select an option --</option>
              {dropdownOptions.map((option, index) => (
                <option key={index} value={option.id}>
                  {option.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleDropdownSubmit}
              className="dropdown-submit-button"
              disabled={!selectedValue}
            >
              Submit
            </button>
          </div>
        </div>

        {!dropdownData && (
          <p className="waiting-message">Waiting for data from parent window...</p>
        )}
      </div>
    </>
  )
}

export default App
