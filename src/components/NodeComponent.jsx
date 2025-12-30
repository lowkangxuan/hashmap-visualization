export function NodeComponent({bucketIndex, nodeIndex, nodeKey, nodeValue, nodeRef, selected}) {
    return (
        <div className={`node ${selected ? 'selected' : ''}`}
             ref={(el) => {
                 const bucketKey = `bucket-${bucketIndex}`;
                 const nodeKey = `node-${nodeIndex}`;

                 // Ensure bucket exists (for mount path)
                 if (!nodeRef.current[bucketKey]) nodeRef.current[bucketKey] = {};

                 if (el) {
                     // mount / update
                     nodeRef.current[bucketKey][nodeKey] = el;
                 }
                 else {
                     // unmount: remove stale reference
                     delete nodeRef.current[bucketKey][nodeKey];

                     // optional: if bucket now empty, remove bucket too
                     if (Object.keys(nodeRef.current[bucketKey]).length === 0) {
                         delete nodeRef.current[bucketKey];
                     }
                 }}}
        >
            <div className="key">{nodeKey}</div>
            <div className="value">{nodeValue}</div>
        </div>
    )
}