const FormExample = () => {

    const handleLinkClick =(event) => {
      event.preventDefault()
      alert('リンクのデフォルト動作を防ぎました')
    }

    return (
      <div>
        <h3 className="text-lg font-bold mb-4">リンクの例</h3>
        <a 
            href="https://apple.com"
            onClick={handleLinkClick}
            className="text-blue-500 underline hover:text-blue-700"
            >
              このリンクをクリックしても動きません
        </a>
      </div>
    )
}

export default FormExample